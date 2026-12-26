/**
 * Mirror-side dynamic-asset proxy, shared by the EdgeOne and ESA adapters
 * through `dispatch.ts`.
 *
 * The signed `manifest.json`, model-metadata catalog `.gz`, screenshots, and
 * promotional media no longer
 * live in the repository: they are published to R2 and served on Cloudflare by
 * `functions/hot-update/[[path]].ts` (see that file and the hot-update README
 * for why — a ~137 KB gzip that never delta-compresses was landing in git every
 * day). The non-Cloudflare mirrors are static-only replicas with no R2 binding,
 * so they cannot read the bucket. They proxy the whole prefix from the canonical
 * origin instead and cache it at their own edge — the same shape as the gstatic
 * font proxy, and the same reason it is acceptable: a mirror's *edge* can reach
 * the origin even where its end clients cannot, and clients re-check on a 12 h
 * throttle, so a short edge TTL keeps cross-cloud fetches rare without letting
 * the catalog go stale.
 *
 * Parser scripts and the rare data assets are still committed static files. On
 * ESA the platform serves those before the routine runs. On EdgeOne the root
 * middleware handles extension-bearing paths before static routing. One handler
 * covers both and preserves byte-serving headers for media.
 *
 * Portable by construction (WinterCG `fetch`/`Response` only), so it runs
 * unchanged on the EdgeOne and ESA runtimes.
 */

import type { ApiEnv } from "./dispatch";

/** Canonical origin: the Cloudflare Pages deployment that reads R2. */
// Keep R2 reads on Cloudflare after www.whu.sb moves to Vercel.
const DEFAULT_ORIGIN = "https://cf-origin.whu.sb";

/**
 * Edge cache lifetime, in seconds. The catalog changes at most daily and clients
 * re-check every 12 h, so two minutes is far below anything a user could notice
 * while cutting a chatty mirror's origin fetches to roughly one per edge per TTL.
 * Kept short so a manifest/catalog pair published seconds apart cannot sit long
 * enough to be served mismatched (a mismatch fails the client's sha256 check and
 * is simply retried on the next check — fail-closed, never corrupt).
 */
const EDGE_TTL = 120;
const PROXIED_PREFIXES = ["/hot-update/", "/screenshots/", "/media/promo/"];

function isProxiedPath(pathname: string): boolean {
  return PROXIED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

export interface HotUpdateProxyContext {
  request: Request;
  env?: ApiEnv;
}

export async function onRequestGet(context: HotUpdateProxyContext): Promise<Response> {
  const { request, env } = context;
  const url = new URL(request.url);
  if (!isProxiedPath(url.pathname)) {
    return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  const origin = (env && env.HOT_UPDATE_ORIGIN) || DEFAULT_ORIGIN;

  try {
    // Forward validators and byte ranges so unchanged files can finish with a
    // 304 and promotional video remains seekable.
    const headers: Record<string, string> = {
      "User-Agent": "Luotopia-Homepage-Mirror",
    };
    for (const name of ["If-None-Match", "If-Modified-Since", "Range", "If-Range"]) {
      const value = request.headers.get(name);
      if (value) headers[name] = value;
    }

    const upstream = await fetch(`${origin}${url.pathname}`, {
      method: request.method === "HEAD" ? "HEAD" : "GET",
      headers,
    });

    // A 304 has no body; pass it straight through so the client keeps its cache.
    if (upstream.status === 304) {
      const notModified = new Headers();
      const etag = upstream.headers.get("ETag");
      if (etag) notModified.set("ETag", etag);
      notModified.set(
        "Cache-Control",
        url.pathname.startsWith("/hot-update/")
          ? `public, max-age=0, s-maxage=${EDGE_TTL}, must-revalidate`
          : (upstream.headers.get("Cache-Control") ?? "public, max-age=300"),
      );
      return new Response(null, { status: 304, headers: notModified });
    }

    if (!upstream.ok || (!upstream.body && request.method !== "HEAD")) {
      return new Response("Upstream error", {
        status: upstream.status === 404 ? 404 : 502,
        headers: { "Cache-Control": "public, s-maxage=30" },
      });
    }

    /*
     * Copy only the headers that describe the body; the origin's own
     * `Cache-Control` (no-cache, aimed at the client's 12 h revalidation) is
     * replaced with the mirror's edge TTL, and the ETag rides along so the next
     * conditional request can 304.
     */
    const out = new Headers();
    for (const name of [
      "Content-Type",
      "Content-Length",
      "Content-Range",
      "Accept-Ranges",
      "Content-Disposition",
      "ETag",
      "Last-Modified",
      "Content-Encoding",
    ]) {
      const value = upstream.headers.get(name);
      if (value) out.set(name, value);
    }
    out.set(
      "Cache-Control",
      url.pathname.startsWith("/hot-update/")
        ? `public, max-age=0, s-maxage=${EDGE_TTL}, must-revalidate`
        : (upstream.headers.get("Cache-Control") ?? "public, max-age=300"),
    );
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
