/**
 * Reverse-proxy GitHub Release assets with long edge cache.
 *
 * GET|HEAD /api/releases/download/:tag/:filename
 * Example: /api/releases/download/v1.0.0%2B3/app-arm64-v8a-release.apk
 *
 * Only serves assets that belong to REPO (default ClosedWHU/Luotopia).
 *
 * `GITHUB_MIRROR` (MirrorDock) is tried first as a stream: one subrequest to
 * the deterministic release-asset path, no GitHub API call. The response is
 * edge-cached, so the slow hop happens once per asset per POP. The Vercel
 * `middleware.ts` cannot stream, which is why it 302s to the same URL instead.
 *
 * `GITHUB_ASSET_MIRROR` (e.g. `https://gh-proxy.com,https://ghfast.top`)
 * reroutes the byte fetch through public GitHub download proxies — the
 * deployment knob for the EdgeOne/ESA mirrors, whose mainland-China egress
 * reaches GitHub far worse than it reaches a proxy like this. Prefixes are
 * tried in order, straight GitHub last; whichever answers, the response is
 * edge-cached here, so the slow hop happens once per asset per POP and every
 * later download is local.
 */

import {
  assetCacheHeaders,
  GH_API_CACHE_TTL,
  GH_ASSET_CACHE_TTL,
  ghFetch,
  githubMirrorUrl,
  json,
  type GhRelease,
} from "../../../lib/github-releases";

function parsePath(raw: string | string[] | undefined): { tag: string; name: string } | null {
  const parts = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split("/").filter(Boolean)
      : [];
  if (parts.length < 2) return null;
  const tag = decodeURIComponent(parts[0] || "");
  const name = decodeURIComponent(parts.slice(1).join("/"));
  if (!tag || !name) return null;
  // Basic traversal / abuse guards
  if (tag.includes("..") || name.includes("..") || name.includes("\\")) return null;
  if (name.length > 256 || tag.length > 128) return null;
  return { tag, name };
}

/**
 * The deterministic `browser_download_url` shape. Used for the mirror hop,
 * which is why the mirror path needs no GitHub API call at all: a draft or
 * never-published asset simply 404s here like it would on github.com, and the
 * fall-through below still produces the precise API-sourced error.
 */
function releaseDownloadUrl(repo: string, tag: string, name: string): string {
  return `https://github.com/${repo}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(name)}`;
}

function mirrorReleaseDownloadUrl(mirror: string | undefined, repo: string, tag: string, name: string): string {
  return githubMirrorUrl(mirror, "releases", `${repo}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(name)}`);
}

/** `bytes=<start>-<end>/<total>`; anything else is not a range we can use. */
function parseContentRange(value: string | null): { start: number; end: number; total: number } | null {
  const match = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(value ?? "");
  if (!match) return null;
  const [start, end, total] = [Number(match[1]), Number(match[2]), Number(match[3])];
  if (![start, end, total].every(Number.isSafeInteger) || end < start || end >= total) return null;
  return { start, end, total };
}

/** The one range shape this route forwards: `bytes=<start>-<end>` or `bytes=<start>-`. */
function forwardableRange(value: string | null): string | null {
  const range = value?.trim() ?? "";
  return /^bytes=\d*-\d*$/.test(range) ? range : null;
}

/**
 * Hand the runtime a body of known size. A stream whose length the runtime
 * cannot measure is always sent chunked, with any Content-Length removed, so
 * the header set above is dropped unless the body is wrapped in a stream that
 * declares the exact length. Only Cloudflare's runtime has FixedLengthStream;
 * elsewhere the plain response stands and the platform does what it can.
 */
async function bodyWithKnownLength(upstream: Response, status: number, headers: Headers): Promise<Response> {
  const length = Number(headers.get("Content-Length"));
  if (!upstream.body || !Number.isSafeInteger(length) || length < 0) {
    headers.set("X-Length-Mode", "none");
    return new Response(upstream.body, { status, headers });
  }
  try {
    // @ts-ignore -- a Cloudflare runtime module; other runtimes throw and fall through.
    let streams;
    let via = "";
    for (const name of ["cloudflare:streams", "cloudflare:stream"]) {
      try { streams = await import(name); via = name; break; } catch (error) { via = `${name}: ${error instanceof Error ? error.message : String(error)}`; }
    }
    if (!streams) throw new Error(via);
    const { readable, writable } = new streams.FixedLengthStream(length);
    // Not awaited: the response pulls the readable side, which drives the pipe.
    // A body shorter or longer than declared errors the stream, as it should.
    upstream.body.pipeTo(writable).catch(() => {});
    headers.set("X-Length-Mode", `fixed via ${via}`);
    return new Response(readable, { status, headers });
  } catch (error) {
    headers.set("X-Length-Mode", `passthrough: ${error instanceof Error ? error.message : String(error)}`);
    return new Response(upstream.body, { status, headers });
  }
}

/**
 * Shared success tail: stream the upstream body with the download headers.
 *
 * A CDN in front of a mirror may re-chunk GET bodies and drop Content-Length
 * (ESA does), which leaves a client with no total to show progress against.
 * `contentLengthFallback` is the size learned from a HEAD of the same asset
 * and stands in for the missing length. `partial` exposes an upstream 206 to
 * a client that asked for a range, with its Content-Range and range length.
 */
function assetResponse(
  upstream: Response,
  name: string,
  tag: string,
  contentTypeFallback: string,
  proxiedFrom: string,
  contentLengthFallback = "",
  partial = false,
): Promise<Response> {
  const contentType = upstream.headers.get("Content-Type") || contentTypeFallback;
  const range = parseContentRange(upstream.headers.get("Content-Range"));
  const contentLength =
    upstream.headers.get("Content-Length") ||
    (range ? String(partial ? range.end - range.start + 1 : range.total) : "") ||
    contentLengthFallback;

  const headers = new Headers({
    "Content-Type": contentType,
    "Content-Disposition": `attachment; filename="${name.replace(/"/g, "")}"`,
    "Access-Control-Allow-Origin": "*",
    "Accept-Ranges": "bytes",
    ...assetCacheHeaders(),
    "X-Content-Type-Options": "nosniff",
    "X-Proxied-From": proxiedFrom,
    "X-Release-Tag": tag,
  });
  if (partial && range) headers.set("Content-Range", `bytes ${range.start}-${range.end}/${range.total}`);
  if (contentLength) headers.set("Content-Length", contentLength);

  // Stream body; do not buffer whole file in memory
  return bodyWithKnownLength(upstream, partial && range ? 206 : 200, headers);
}

type DownloadContext = {
  request: Request;
  env: { REPO?: string; GITHUB_TOKEN?: string; GITHUB_ASSET_MIRROR?: string; GITHUB_MIRROR?: string };
  params: { path?: string | string[] };
};

export async function onRequestGet(context: DownloadContext): Promise<Response> {
  const { env, params } = context;
  const repo = env.REPO || "ClosedWHU/Luotopia";
  const token = env.GITHUB_TOKEN || "";

  const parsed = parsePath(params.path);
  if (!parsed) {
    return json({ error: "bad_request", message: "Usage: /api/releases/download/:tag/:filename" }, 400, {
      "Cache-Control": "no-store",
    });
  }
  const { tag, name } = parsed;

  const mirrorDownloadUrl = mirrorReleaseDownloadUrl(env.GITHUB_MIRROR, repo, tag, name);
  if (mirrorDownloadUrl) {
    // The client's own range goes through so a paused download can resume.
    const clientRange = forwardableRange(context.request.headers.get("Range"));
    const mirrorHeaders = { "User-Agent": "Luotopia-Homepage-Pages", ...(token ? { Authorization: `Bearer ${token}` } : {}) };
    try {
      /*
       * MirrorDock sits behind a CDN that re-chunks GET bodies and drops
       * Content-Length, and the edge cache in front of the stream serves a range
       * from the cached object as a plain 200, so neither hop can tell the
       * client how large the file is. A HEAD reaches MirrorDock uncached and
       * does carry the length; the bytes then stream from the cache. A client
       * range bypasses the cache so the CDN answers it with a real 206.
       */
      const head = await fetch(mirrorDownloadUrl, {
        method: "HEAD",
        headers: mirrorHeaders,
        redirect: "follow",
        cache: "no-store",
      } as RequestInit);
      const total = head.ok ? head.headers.get("Content-Length") : null;
      if (total) {
        const cache = clientRange
          ? { cache: "no-store" }
          : { cf: { cacheTtl: GH_ASSET_CACHE_TTL, cacheEverything: true, cacheTtlByStatus: { "200-299": GH_ASSET_CACHE_TTL, "404": 120, "500-599": 0 } } };
        const mirrored = await fetch(head.url || mirrorDownloadUrl, {
          headers: { ...mirrorHeaders, ...(clientRange ? { Range: clientRange } : {}) },
          redirect: "follow",
          ...cache,
        } as RequestInit);
        if (mirrored.ok && mirrored.body) {
          const range = parseContentRange(mirrored.headers.get("Content-Range"));
          return assetResponse(mirrored, name, tag, "application/octet-stream", new URL(mirrorDownloadUrl).host, total, clientRange !== null && range !== null);
        }
        await mirrored.body?.cancel();
      }
    } catch {
      // Fall through to the configured public mirrors and GitHub API.
    }
  }

  /*
   * Mirror hops, when configured. `GITHUB_ASSET_MIRROR` takes a comma/space-
   * separated list of prefixes tried in order — public mirrors are shared
   * free infrastructure, so one being rate-limited or dead is routine, and
   * the list is what keeps that a non-event. gh-proxy-shaped proxies take
   * the full GitHub URL as their path and follow the redirect to the CDN
   * themselves. Anything other than a clean 200 — 404 while a mirror
   * revalidates, 429 rate limit, 5xx, network failure — moves to the next
   * prefix and finally to the authoritative GitHub API path: mirrors are
   * accelerators, never the source of truth. https-only so a mistyped value
   * cannot downgrade the fetch.
   *
   * ESA budget note: every hop is a subrequest, and ESA caps an invocation at
   * 4. One mirror keeps the worst case (mirror fails → tag → asset → browser
   * URL) exactly at the cap; with two mirrors only the deepest fallback can
   * exceed it, and it degrades to `fetch_failed` rather than looping.
   */
  const mirrors = (env.GITHUB_ASSET_MIRROR || "")
    .split(/[\s,]+/)
    .map((candidate) => candidate.trim().replace(/\/+$/, ""))
    .filter((candidate) => candidate.startsWith("https://"));
  for (const mirror of mirrors) {
    try {
      const upstream = await fetch(`${mirror}/${releaseDownloadUrl(repo, tag, name)}`, {
        headers: { "User-Agent": "Luotopia-Homepage-Pages" },
        redirect: "follow",
        cf: {
          cacheTtl: GH_ASSET_CACHE_TTL,
          cacheEverything: true,
          cacheTtlByStatus: { "200-299": GH_ASSET_CACHE_TTL, "404": 120, "500-599": 0 },
        },
      } as RequestInit);
      if (upstream.ok && upstream.body) {
        return assetResponse(upstream, name, tag, "application/octet-stream", new URL(mirror).host);
      }
      await upstream.body?.cancel();
    } catch {
      // This mirror is unreachable from this node: try the next one.
    }
  }

  try {
    // Resolve release by tag (cached at edge)
    const relRes = await ghFetch(`/repos/${repo}/releases/tags/${encodeURIComponent(tag)}`, token, {
      cacheTtl: GH_API_CACHE_TTL,
      githubMirror: env.GITHUB_MIRROR,
    });
    if (relRes.status === 404) {
      return json({ error: "not_found", message: `Release tag not found: ${tag}` }, 404, {
        "Cache-Control": "public, s-maxage=60",
      });
    }
    if (!relRes.ok) {
      const text = await relRes.text();
      return json(
        { error: "github_error", status: relRes.status, message: text.slice(0, 200) },
        502,
        { "Cache-Control": "public, s-maxage=30" },
      );
    }

    const release = (await relRes.json()) as GhRelease;
    if (release.draft) {
      return json({ error: "not_found", message: "Draft releases are not downloadable" }, 404, {
        "Cache-Control": "no-store",
      });
    }

    const asset = (release.assets || []).find((a) => a.name === name);
    if (!asset) {
      return json(
        { error: "not_found", message: `Asset not found on ${tag}: ${name}` },
        404,
        { "Cache-Control": "public, s-maxage=120" },
      );
    }

    // Prefer API asset endpoint (works with token; returns redirect or body)
    const assetApi = await ghFetch(`/repos/${repo}/releases/assets/${asset.id}`, token, {
      accept: "application/octet-stream",
      cacheTtl: GH_ASSET_CACHE_TTL,
      redirect: "follow",
      githubMirror: env.GITHUB_MIRROR,
    });

    let upstream = assetApi;
    // Fallback to browser_download_url if API asset path fails
    if (!upstream.ok && asset.browser_download_url) {
      upstream = await fetch(mirrorReleaseDownloadUrl(env.GITHUB_MIRROR, repo, tag, name) || asset.browser_download_url, {
        headers: {
          "User-Agent": "Luotopia-Homepage-Pages",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        redirect: "follow",
        cf: {
          cacheTtl: GH_ASSET_CACHE_TTL,
          cacheEverything: true,
          cacheTtlByStatus: { "200-299": GH_ASSET_CACHE_TTL, "404": 120, "500-599": 0 },
        },
      } as RequestInit);
    }

    if (!upstream.ok) {
      const text = await upstream.text().catch(() => "");
      return json(
        {
          error: "upstream_error",
          status: upstream.status,
          message: text.slice(0, 200) || "Failed to fetch asset from GitHub",
        },
        upstream.status === 404 ? 404 : 502,
        { "Cache-Control": "public, s-maxage=30" },
      );
    }

    return assetResponse(
      upstream,
      name,
      tag,
      asset.content_type || "application/octet-stream",
      "github-releases",
      String(asset.size || ""),
    );
  } catch (e) {
    return json(
      { error: "fetch_failed", message: e instanceof Error ? e.message : String(e) },
      502,
      { "Cache-Control": "no-store" },
    );
  }
}

/**
 * Pages does not route HEAD to `onRequestGet`; without this a HEAD fell
 * through to the static layer and came back as a bare 404. Same answer as
 * GET, body removed.
 */
export async function onRequestHead(context: DownloadContext): Promise<Response> {
  const response = await onRequestGet(context);
  await response.body?.cancel();
  return new Response(null, response);
}
