/*
 * Select the fastest origin for dynamic homepage assets.
 *
 * ESA is deliberately the initial route. A background probe can move the
 * selection to EdgeOne or Cloudflare after the page is already usable. The
 * worker only owns asset prefixes that every candidate can serve, including
 * Astro's hashed CSS and JavaScript under `/_astro/`, so document navigation
 * and API requests keep their normal host and authentication rules.
 */

const CDN_ORIGINS = [
  "https://whu-homepage-esa.tsinbei.cn",
  "https://whu-homepage-edgeone.tsinbei.cn",
  "https://cf-origin.whu.sb",
];
const DEFAULT_ORIGIN = CDN_ORIGINS[0];
const PROBE_PATH = "/hot-update/manifest.json";
const ASSET_PREFIXES = [
  "/hot-update/",
  "/screenshots/",
  "/media/promo/",
  "/fonts/gstatic/",
  "/_astro/",
];

let activeOrigin = DEFAULT_ORIGIN;
let benchmarkStarted = false;

function isAssetPath(pathname) {
  return ASSET_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function upstreamUrl(origin, requestUrl) {
  return `${origin}${requestUrl.pathname}${requestUrl.search}`;
}

function forwardedHeaders(request, staticAstroAsset) {
  const headers = new Headers();
  const names = staticAstroAsset
    ? ["Accept"]
    : ["Accept", "Range", "If-None-Match", "If-Modified-Since", "If-Range"];
  for (const name of names) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  return headers;
}

async function fetchFromOrigin(request, origin) {
  const requestUrl = new URL(request.url);
  const staticAstroAsset = requestUrl.pathname.startsWith("/_astro/");
  return fetch(upstreamUrl(origin, requestUrl), {
    method: request.method,
    headers: forwardedHeaders(request, staticAstroAsset),
    // The static mirror hosts do not expose CORS headers for hashed Astro
    // files. An opaque response is valid for a script, stylesheet, font, image,
    // or media subresource and still keeps those bytes on the selected CDN.
    mode: staticAstroAsset ? "no-cors" : "cors",
    credentials: "omit",
    redirect: "follow",
    cache: "default",
  });
}

async function fetchAsset(request) {
  const origins = [activeOrigin].concat(CDN_ORIGINS.filter((origin) => origin !== activeOrigin));
  for (const origin of origins) {
    try {
      const response = await fetchFromOrigin(request, origin);
      if (response.ok || response.status === 304 || response.type === "opaque") {
        if (origin !== activeOrigin) activeOrigin = origin;
        return response;
      }
    } catch {
      // Try the next configured origin, then let the page host handle the miss.
    }
  }
  return fetch(request);
}

async function probeOrigin(origin) {
  const started = Date.now();
  const separator = PROBE_PATH.includes("?") ? "&" : "?";
  const response = await fetch(`${origin}${PROBE_PATH}${separator}cdn_probe=${started}`, {
    method: "GET",
    mode: "cors",
    credentials: "omit",
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`CDN probe failed: ${response.status}`);
  if (response.body) await response.body.cancel();
  return { origin, elapsed: Date.now() - started };
}

async function benchmarkOrigins() {
  if (benchmarkStarted) return;
  benchmarkStarted = true;
  const results = await Promise.all(CDN_ORIGINS.map(async (origin) => {
    try {
      return await probeOrigin(origin);
    } catch {
      return null;
    }
  }));
  const healthy = results.filter(Boolean);
  if (healthy.length === 0) return;
  healthy.sort((a, b) => a.elapsed - b.elapsed);
  const fastest = healthy[0];
  const current = healthy.find((result) => result.origin === activeOrigin);
  if (!current || fastest.elapsed < current.elapsed) {
    activeOrigin = fastest.origin;
  }
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
  void benchmarkOrigins();
});

self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== "GET" && event.request.method !== "HEAD") return;
  if (requestUrl.origin !== self.location.origin || !isAssetPath(requestUrl.pathname)) return;
  event.respondWith(fetchAsset(event.request));
});
