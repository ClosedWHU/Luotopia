import { next, rewrite } from "@vercel/functions";

const DEEPLINK_HOST = "luotopia.whu.sb";
const DEFAULT_GITHUB_MIRROR = "https://mirrors.tsinbei.cn";
const LOCALES = new Set(["en", "ja", "ko", "es", "fr", "pt", "ru", "vi", "zh-hant"]);

function githubMirrorOrigin(value: string | undefined): string {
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

const GITHUB_MIRROR = githubMirrorOrigin(process.env.GITHUB_MIRROR);

function localeFromTag(value: string | null | undefined): string {
  const tag = String(value || "").trim().toLowerCase().replace(/_/g, "-");
  if (!tag) return "";
  if (tag === "zh-tw" || tag === "zh-hk" || tag.startsWith("zh-hant")) return "zh-hant";
  const base = tag.split("-")[0];
  return LOCALES.has(base) ? base : "";
}

function localeFromCookie(cookie: string | null): string {
  const match = String(cookie || "").match(/(?:^|;\s*)luotopia_lang=([^;]+)/);
  if (!match) return "";
  try {
    return localeFromTag(decodeURIComponent(match[1]));
  } catch {
    return "";
  }
}

function localeFromAcceptLanguage(value: string | null): string {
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

function deepLinkLocale(request: Request, url: URL): string {
  return (
    localeFromTag(url.searchParams.get("lang")) ||
    localeFromCookie(request.headers.get("cookie")) ||
    localeFromAcceptLanguage(request.headers.get("accept-language")) ||
    ""
  );
}

function githubReleaseDownloadRedirect(url: URL): Response | null {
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
  if (!tag || !name || tag.includes("..") || name.includes("..") || name.includes("\\")) {
    return null;
  }

  const mirrorUrl = new URL(
    `${GITHUB_MIRROR}/github/releases/ClosedWHU/Luotopia/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(name)}`,
  );
  mirrorUrl.search = url.search;
  return Response.redirect(mirrorUrl, 302);
}

/** Preserve app deep-link URLs while serving the static launch page internally. */
export default function proxy(request: Request) {
  const url = new URL(request.url);
  if (request.method === "GET" || request.method === "HEAD") {
    const downloadRedirect = githubReleaseDownloadRedirect(url);
    if (downloadRedirect) return downloadRedirect;
  }
  if (url.hostname !== DEEPLINK_HOST || request.method !== "GET") return next();
  if (
    url.pathname === "/open" ||
    url.pathname.startsWith("/open/") ||
    url.pathname.startsWith("/.well-known/")
  ) {
    return next();
  }

  const locale = deepLinkLocale(request, url);
  const target = new URL(locale ? `/${locale}/open/` : "/open/", url);
  target.search = url.search;
  target.searchParams.delete("lang");
  return rewrite(target);
}

export const config = {
  runtime: "nodejs",
  matcher: ["/:path*"],
};
