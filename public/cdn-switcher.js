/*
 * Select the fastest origin for homepage assets.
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
const PROBES = [
  { key: "/hot-update/", path: "/hot-update/manifest.json" },
  { key: "/screenshots/", path: "/screenshots/zh-Hans/light/phone/schedule.webp" },
  {
    key: "/media/promo/",
    path: "/media/promo/v1.1.0/video.mp4",
    headers: { Range: "bytes=0-0" },
  },
];
const ASSET_PREFIXES = [
  "/hot-update/",
  "/screenshots/",
  "/media/promo/",
  "/fonts/gstatic/",
  "/_astro/",
  "/img/",
  "/favicon",
  "/apple-touch-icon",
];

const activeOrigins = new Map();
let benchmarkStarted = false;

function isAssetPath(pathname) {
  return ASSET_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function isStaticAssetPath(pathname) {
  return pathname.startsWith("/_astro/") ||
    pathname.startsWith("/img/") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/apple-touch-icon");
}

function upstreamUrl(origin, requestUrl) {
  return `${origin}${requestUrl.pathname}${requestUrl.search}`;
}

function assetGroup(pathname) {
  return ASSET_PREFIXES.find((prefix) => pathname.startsWith(prefix)) ?? "";
}

function forwardedHeaders(request, staticAsset) {
  const headers = new Headers();
  const names = staticAsset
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
  const staticAsset = isStaticAssetPath(requestUrl.pathname);
  return fetch(upstreamUrl(origin, requestUrl), {
    method: request.method,
    headers: forwardedHeaders(request, staticAsset),
    mode: "cors",
    credentials: "omit",
    redirect: "follow",
    cache: "default",
  });
}

async function fetchAsset(request) {
  const group = assetGroup(new URL(request.url).pathname);
  const preferredOrigin = activeOrigins.get(group) ?? DEFAULT_ORIGIN;
  const origins = [preferredOrigin].concat(CDN_ORIGINS.filter((origin) => origin !== preferredOrigin));
  for (const origin of origins) {
    try {
      const response = await fetchFromOrigin(request, origin);
      if (response.ok || response.status === 304 || response.type === "opaque") {
        activeOrigins.set(group, origin);
        return response;
      }
    } catch {
      // Try the next configured origin, then let the page host handle the miss.
    }
  }
  return fetch(request);
}

async function probeOrigin(origin, probe) {
  const started = Date.now();
  const separator = probe.path.includes("?") ? "&" : "?";
  const response = await fetch(`${origin}${probe.path}${separator}cdn_probe=${started}`, {
    method: "GET",
    headers: probe.headers,
    mode: "cors",
    credentials: "omit",
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`CDN probe failed: ${response.status}`);
  if (response.body) await response.body.cancel();
  return { origin, elapsed: Date.now() - started };
}

async function benchmarkProbe(probe) {
  const results = await Promise.all(CDN_ORIGINS.map(async (origin) => {
    try {
      return await probeOrigin(origin, probe);
    } catch {
      return null;
    }
  }));
  const healthy = results.filter(Boolean);
  if (healthy.length === 0) return;
  healthy.sort((a, b) => a.elapsed - b.elapsed);
  activeOrigins.set(probe.key, healthy[0].origin);
}

async function benchmarkOrigins() {
  if (benchmarkStarted) return;
  benchmarkStarted = true;
  await Promise.all(PROBES.map(benchmarkProbe));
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
