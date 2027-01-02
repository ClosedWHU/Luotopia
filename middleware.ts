/**
 * EdgeOne Makers middleware — lives at the PROJECT ROOT (beside edgeone.json),
 * which is where EdgeOne's own pipeline compiles it from. (An earlier attempt put
 * a bundled middleware.js at the *output* root; EdgeOne served that as a plain
 * static asset at /middleware.js instead of running it.)
 *
 * Why middleware and not edge functions: EdgeOne routes extension-bearing paths
 * (.json, .gz, .js, .ttf, .apk, …) to static-file handling and NEVER to an edge
 * function — verified for [[path]] and [[default]] catch-alls and for exact
 * multi-dot routes, all of which 404, while extension-less /api/status works.
 * Several of this site's dynamic routes serve extension-bearing paths and have no
 * static copy, so on this mirror they can only be answered by something that runs
 * before static routing. Middleware does exactly that and may return a Response
 * directly, so it reverse-proxies those paths from the canonical origin
 * (www.whu.sb, Cloudflare), whose own functions do the real work:
 *
 *   /hot-update/manifest.json                     → R2 (signed manifest)
 *   /hot-update/assets/model-metadata-catalog…gz  → R2 (daily model catalog)
 *   /fonts/gstatic/*                              → fonts.gstatic.com proxy
 *   /api/releases/download/*                      → GitHub Release asset proxy
 *
 * The named export keeps the EdgeOne proxy classification narrow. The default
 * export below is Vercel's routing middleware entry. The hot-update proxy mirrors
 * functions/lib/hot-update-origin.ts (the ESA path) — keep the cache intent in
 * sync; gstatic/releases keep the origin's own Cache-Control (immutable fonts,
 * long-lived assets).
 */

// Cloudflare Pages remains the R2/API origin after www.whu.sb moves to Vercel.
const ORIGIN = "https://cf-origin.whu.sb";
const FALLBACK_ORIGINS = [ORIGIN, "https://whu-homepage-esa.tsinbei.cn"];

/** Mutable, revalidated often: a short edge TTL beats a cross-cloud hit per check. */
const HOT_UPDATE_EDGE_TTL = 120;

const HOT_UPDATE_PATHS = new Set([
  "/hot-update/manifest.json",
  "/hot-update/assets/model-metadata-catalog.json.gz",
]);

/** Path prefixes proxied from the origin (extension-bearing, no static copy). */
const PROXIED_PREFIXES = [
  "/fonts/gstatic/",
  "/api/releases/download/",
  "/api/cli/releases/download/",
  "/screenshots/",
  "/media/promo/",
];

const DEEPLINK_HOST = "luotopia.whu.sb";
const DEFAULT_GITHUB_MIRROR = "https://mirrors.tsinbei.cn";
const LOCALES = new Set(["en", "ja", "ko", "es", "fr", "pt", "ru", "vi", "zh-hant"]);

/**
 * Vercel middleware's rewrite protocol is represented by a response header.
 * Keep this tiny adapter local because EdgeOne also loads this module for its
 * named middleware and cannot resolve the Vercel helper package there.
 */
function vercelRewrite(destination) {
  return new Response(null, {
    headers: { "x-middleware-rewrite": String(destination) },
  });
}

function githubMirrorOrigin(value) {
  if (!value) return DEFAULT_GITHUB_MIRROR;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
      return DEFAULT_GITHUB_MIRROR;
    }
    return `${url.origin}${url.pathname.replace(/\/+$/, "")}`;
  } catch {
    return DEFAULT_GITHUB_MIRROR;
  }
}

const GITHUB_MIRROR = githubMirrorOrigin(typeof process !== "undefined" ? process.env.GITHUB_MIRROR : "");

function classify(pathname) {
  if (HOT_UPDATE_PATHS.has(pathname)) return "hot-update";
  for (const prefix of PROXIED_PREFIXES) {
    if (pathname.startsWith(prefix)) return "proxy";
  }
  return null;
}

async function fetchFromOrigins(path, init) {
  let lastResponse = null;
  let lastError = null;
  for (const origin of FALLBACK_ORIGINS) {
    try {
      const response = await fetch(origin + path, init);
      lastResponse = response;
      if (response.ok || response.status === 304 || (response.status >= 300 && response.status < 400)) {
        return response;
      }
    } catch (error) {
      lastError = error;
    }
  }
  if (lastResponse) return lastResponse;
  throw lastError ?? new Error("All asset origins failed");
}

export async function middleware(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const kind = classify(url.pathname);
  // Defensive: the matcher should already restrict us, but never proxy a path we
  // did not claim — hand anything else straight back to EdgeOne's own routing.
  if (!kind) return next();

  try {
    const reqHeaders = { "User-Agent": "Luotopia-Homepage-Mirror" };
    // Forward conditional headers so an unchanged file is a cheap 304 end to end.
    for (const h of ["If-None-Match", "If-Modified-Since", "Range", "If-Range"]) {
      const v = request.headers.get(h);
      if (v) reqHeaders[h] = v;
    }

    const upstream = await fetchFromOrigins(url.pathname + url.search, {
      method: request.method === "HEAD" ? "HEAD" : "GET",
      headers: reqHeaders,
      redirect: "manual",
    });

    // Redirects (release assets can 302 to a CDN) and 304s pass through verbatim.
    if (upstream.status === 304 || (upstream.status >= 300 && upstream.status < 400)) {
      const h = new Headers();
      for (const k of ["Location", "ETag", "Last-Modified", "Cache-Control"]) {
        const v = upstream.headers.get(k);
        if (v) h.set(k, v);
      }
      if (!h.has("Cache-Control")) h.set("Cache-Control", "no-store");
      return new Response(null, { status: upstream.status, headers: h });
    }

    if (!upstream.ok || (!upstream.body && request.method !== "HEAD")) {
      return new Response("Upstream error", {
        status: upstream.status === 404 ? 404 : 502,
        headers: { "Cache-Control": "public, s-maxage=30" },
      });
    }

    const out = new Headers();
    for (const k of [
      "Content-Type",
      "Content-Disposition",
      "ETag",
      "Last-Modified",
      "Accept-Ranges",
      "Content-Range",
      "Expires",
    ]) {
      const v = upstream.headers.get(k);
      if (v) out.set(k, v);
    }
    // Only forward Content-Length when the body was not transport-decoded, or it
    // would disagree with the (decompressed) bytes we stream.
    if (!upstream.headers.get("Content-Encoding")) {
      const cl = upstream.headers.get("Content-Length");
      if (cl) out.set("Content-Length", cl);
    }
    if (kind === "hot-update") {
      out.set("Cache-Control", `public, max-age=0, s-maxage=${HOT_UPDATE_EDGE_TTL}, must-revalidate`);
    } else {
      // gstatic is content-addressed/immutable and release assets are long-lived;
      // the origin already sets the right policy, so honour it.
      const cc = upstream.headers.get("Cache-Control");
      if (cc) out.set("Cache-Control", cc);
    }
    out.set("Access-Control-Allow-Origin", "*");
    out.set("X-Content-Type-Options", "nosniff");

    return new Response(upstream.body, { status: upstream.status, headers: out });
  } catch (e) {
    return new Response(e instanceof Error ? e.message : "Fetch failed", {
      status: 502,
      headers: { "Cache-Control": "no-store" },
    });
  }
}

function localeFromTag(value) {
  const tag = String(value || "").trim().toLowerCase().replace(/_/g, "-");
  if (!tag) return "";
  if (tag === "zh-tw" || tag === "zh-hk" || tag.startsWith("zh-hant")) return "zh-hant";
  const base = tag.split("-")[0];
  return LOCALES.has(base) ? base : "";
}

function isDefaultLocaleTag(value) {
  const tag = String(value || "").trim().toLowerCase().replace(/_/g, "-");
  return tag === "zh" || tag === "zh-cn" || tag === "zh-sg" || tag === "zh-my" || tag.startsWith("zh-hans");
}

function readCookieMap(cookie) {
  const found = new Map();
  for (const part of String(cookie || "").split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    const name = part.slice(0, eq).trim();
    if (!found.has(name)) {
      const raw = part.slice(eq + 1).trim();
      try {
        found.set(name, decodeURIComponent(raw));
      } catch {
        found.set(name, raw);
      }
    }
  }
  return found;
}

function resolvePreferredLocale(langParam, cookieHeader, acceptLanguage) {
  if (langParam) {
    if (isDefaultLocaleTag(langParam)) return "";
    const matched = localeFromTag(langParam);
    if (matched) return matched;
  }
  const cookies = readCookieMap(cookieHeader);
  for (const name of ["lt-locale", "luotopia_lang", "lt-language"]) {
    const value = cookies.get(name);
    if (!value) continue;
    if (isDefaultLocaleTag(value)) return "";
    const matched = localeFromTag(value);
    if (matched) return matched;
  }
  return localeFromAcceptLanguage(acceptLanguage);
}

function localeFromAcceptLanguage(value) {
  return String(value || "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((item) => item.trim().startsWith("q="));
      return { tag, q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter((item) => item.q > 0)
    .sort((a, b) => b.q - a.q)
    .map((item) => localeFromTag(item.tag))
    .find(Boolean) || "";
}

function githubReleaseDownloadRedirect(url) {
  const prefix = "/api/releases/download/";
  if (!url.pathname.startsWith(prefix)) return null;
  const parts = url.pathname.slice(prefix.length).split("/").filter(Boolean);
  if (parts.length < 2) return null;

  let tag = "";
  let name = "";
  try {
    tag = decodeURIComponent(parts.shift() || "");
    name = parts.map((part) => decodeURIComponent(part)).join("/");
  } catch {
    return null;
  }
  if (!tag || !name || tag.includes("..") || name.includes("..") || name.includes("\\")) return null;

  const mirrorUrl = new URL(
    `${GITHUB_MIRROR}/github/releases/ClosedWHU/Luotopia/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(name)}`,
  );
  mirrorUrl.search = url.search;
  return Response.redirect(mirrorUrl, 302);
}

/** Vercel routing middleware for app deep links and public App Release downloads. */
export default function vercelMiddleware(request) {
  const url = new URL(request.url);
  if (request.method === "GET" || request.method === "HEAD") {
    const downloadRedirect = githubReleaseDownloadRedirect(url);
    if (downloadRedirect) return downloadRedirect;
  }
  if (url.hostname !== DEEPLINK_HOST || request.method !== "GET") return;
  if (
    url.pathname === "/open" ||
    url.pathname.startsWith("/open/") ||
    url.pathname.startsWith("/.well-known/")
  ) {
    return;
  }

  const locale = resolvePreferredLocale(
    url.searchParams.get("lang"),
    request.headers.get("cookie"),
    request.headers.get("accept-language"),
  );
  const target = new URL(locale ? `/${locale}/open/` : "/open/", url);
  target.search = url.search;
  target.searchParams.delete("lang");
  return vercelRewrite(target);
}

export const config = {
  runtime: "nodejs",
  matcher: [
    "/hot-update/manifest.json",
    "/hot-update/assets/model-metadata-catalog.json.gz",
    "/fonts/gstatic/:path*",
    "/api/releases/download/:path*",
    "/api/cli/releases/download/:path*",
    "/:path*",
  ],
};
