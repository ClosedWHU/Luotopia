/**
 * Reverse-proxy GitHub Release assets with long edge cache.
 *
 * Shared by App and authenticated CLI download routes on all platforms.
 * Example: /api/releases/download/v1.0.0%2B3/app-arm64-v8a-release.apk
 *
 * Only serves assets that belong to REPO (default ClosedWHU/Luotopia).
 *
 * Pages gives GitHub a head start for public assets. Private CLI assets
 * use GitHub's authenticated asset API directly. Vercel redirects public GETs.
 *
 * `GITHUB_ASSET_MIRROR` (e.g. `https://gh-proxy.com,https://ghfast.top`)
 * reroutes the byte fetch through public GitHub download proxies — the
 * deployment knob for the EdgeOne/ESA mirrors, whose mainland-China egress
 * reaches GitHub far worse than it reaches a proxy like this. Prefixes are
 * tried in order, straight GitHub last; whichever answers, the response is
 * edge-cached here, so the slow hop happens once per asset per POP and every
 * later download is local.
 */

import { cachedAsset, rememberRelease } from "./release-asset-cache";
import {
  assetCacheHeaders,
  GH_API_CACHE_TTL,
  GH_ASSET_CACHE_TTL,
  ghFetch,
  githubMirrorUrl,
  json,
  type GhRelease,
} from "./github-releases";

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
  return /^bytes=(?:\d+-\d*|-\d+)$/.test(range) ? range : null;
}

declare const FixedLengthStream: new (length: number) => { readable: ReadableStream; writable: WritableStream };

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
): Response {
  const contentType = upstream.headers.get("Content-Type") || contentTypeFallback;
  const range = parseContentRange(upstream.headers.get("Content-Range"));
  if (upstream.status === 206 && (!partial || !range)) {
    void upstream.body?.cancel().catch(() => {});
    return json({ error: "invalid_upstream_range" }, 502, { "Cache-Control": "no-store" });
  }
  const contentLength = partial && range
    ? String(range.end - range.start + 1)
    : upstream.headers.get("Content-Length") || contentLengthFallback;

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

  // Workers strips Content-Length from streams unless the runtime knows their size.
  const length = Number(contentLength || NaN);
  let body = upstream.body;
  if (body && typeof FixedLengthStream !== "undefined" && Number.isSafeInteger(length) && length >= 0) {
    const { readable, writable } = new FixedLengthStream(length);
    // The response drives the pipe. Awaiting it here would block on backpressure.
    void body.pipeTo(writable).catch(() => {});
    body = readable;
  }
  return new Response(body, { status: partial && range ? 206 : 200, headers });
}

export type DownloadContext = {
  request: Request;
  env: { REPO?: string; GITHUB_TOKEN?: string; GITHUB_ASSET_MIRROR?: string; GITHUB_MIRROR?: string };
  params: { path?: string | string[] };
  privateRepo?: boolean;
  waitUntil?: (task: Promise<void>) => void;
};

// Start the backup early on slow Pages requests. Only a usable stream wins, and
// the losing fetch is aborted before either body is handed to the client.
async function firstStream(load: (url: string, signal: AbortSignal) => Promise<Response | null>, primaryUrl: string, backupUrl: string) {
  const primary = new AbortController();
  const backup = new AbortController();
  const first = load(primaryUrl, primary.signal);
  let timer: ReturnType<typeof setTimeout>;
  const delay = new Promise<null>(resolve => { timer = setTimeout(() => resolve(null), 350); });
  const early = await Promise.race([first, delay]);
  clearTimeout(timer!);
  if (early) return early;
  const second = load(backupUrl, backup.signal);
  const winner = await Promise.race([
    first.then(response => ({ response, other: second, cancel: backup })),
    second.then(response => ({ response, other: first, cancel: primary })),
  ]);
  if (!winner.response) return winner.other;
  winner.cancel.abort();
  void winner.other.then(response => response?.body?.cancel()).catch(() => {});
  return winner.response;
}

export async function onRequestGet(context: DownloadContext): Promise<Response> {
  const start = Date.now();
  const timings: string[] = [];
  async function timed<T>(stage: string, task: Promise<T>): Promise<T> {
    const before = Date.now();
    try {
      const result = await task;
      const status = result instanceof Response ? `;desc="${result.status}"` : `;desc="${result ? 'hit' : 'miss'}"`;
      timings.push(`${stage};dur=${Date.now() - before}${status}`);
      return result;
    } catch (error) {
      timings.push(`${stage};dur=${Date.now() - before};desc="error"`);
      throw error;
    }
  }
  const response = await download(context, timed);
  timings.push(`total;dur=${Date.now() - start}`);
  response.headers.set('Server-Timing', timings.join(', '));
  return response;
}

async function download(context: DownloadContext, timed: <T>(stage: string, task: Promise<T>) => Promise<T>): Promise<Response> {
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

  const clientRange = forwardableRange(context.request.headers.get("Range"));
  const mirrorDownloadUrl = mirrorReleaseDownloadUrl(env.GITHUB_MIRROR, repo, tag, name);
  const known = await timed('metadata', cachedAsset(context, repo, tag, name));
  const userAgent = { "User-Agent": "Luotopia-Homepage-Pages" };
  const headers = { ...userAgent, ...(clientRange ? { Range: clientRange } : {}) };
  const head = context.request.method === 'HEAD';
  if (head && known && !clientRange) return assetResponse(new Response(null), name, tag, known.content_type, 'release-cache', String(known.size));

  async function publicStream(url: string, signal?: AbortSignal): Promise<Response | null> {
    const source = new URL(url).host;
    const stage = source === 'github.com' ? 'github' : 'mirror';
    let upstream: Response | undefined;
    try {
      upstream = await timed(stage, fetch(url, {
        method: head ? 'HEAD' : 'GET', headers, signal, redirect: 'follow',
        ...(clientRange || head ? { cache: 'no-store' } : { cf: { cacheEverything: true, cacheTtlByStatus: { '200': GH_ASSET_CACHE_TTL, '300-599': 0 } } }),
      } as RequestInit));
      const partial = upstream.status === 206 && !!clientRange && !!parseContentRange(upstream.headers.get('Content-Range'));
      if ((!partial && (upstream.status !== 200 || clientRange)) || (!head && !upstream.body)) return null;
      let size = upstream.headers.get('Content-Length') || (known && String(known.size));
      if (!partial && !size && !head) {
        const probe = await timed('size', fetch(upstream.url || url, { method: 'HEAD', headers: userAgent, signal, cache: 'no-store' }));
        if (probe.status === 200) size = probe.headers.get('Content-Length') || undefined;
      }
      if ((!partial && !size) || signal?.aborted) return null;
      const result = assetResponse(upstream, name, tag, known?.content_type || 'application/octet-stream', source, size, partial);
      upstream = undefined;
      return result;
    } catch {
      return null;
    } finally {
      void upstream?.body?.cancel().catch(() => {});
    }
  }

  if (mirrorDownloadUrl && !context.privateRepo) {
    const result = context.waitUntil
      ? await firstStream(publicStream, releaseDownloadUrl(repo, tag, name), mirrorDownloadUrl)
      : await publicStream(mirrorDownloadUrl);
    if (result) return result;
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
  const mirrors = (clientRange ? "" : env.GITHUB_ASSET_MIRROR || "")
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

  // Reach the API directly first, including for private assets. MirrorDock's
  // API route is a fallback for networks that cannot reach api.github.com.
  async function api(path: string, binary = false) {
    const options = binary
      ? { accept: 'application/octet-stream', range: clientRange, redirect: 'manual' as const, cacheTtl: 0 }
      : { cacheTtl: GH_API_CACHE_TTL, redirect: 'manual' as const };
    const stage = binary ? 'asset' : 'tag';
    const direct = await timed(stage, ghFetch(path, token, options)).catch(() => null);
    if (direct && (!env.GITHUB_MIRROR || (direct.status < 500 && direct.status !== 429 && direct.status !== 403))) return direct;
    if (!env.GITHUB_MIRROR) throw new Error('GitHub unavailable');
    void direct?.body?.cancel().catch(() => {});
    return timed(`${stage}_fallback`, ghFetch(path, token, { ...options, githubMirror: env.GITHUB_MIRROR }));
  }

  async function lookupAsset() {
    const relRes = await api(`/repos/${repo}/releases/tags/${encodeURIComponent(tag)}`);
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

    rememberRelease(context, repo, release);
    const asset = (release.assets || []).find((a) => a.name === name);
    if (!asset) {
      return json(
        { error: "not_found", message: `Asset not found on ${tag}: ${name}` },
        404,
        { "Cache-Control": "public, s-maxage=120" },
      );
    }

    return asset;
  }

  try {
    const asset = known || await lookupAsset();
    if (asset instanceof Response) return asset;
    if (head && !clientRange) {
      return assetResponse(new Response(null), name, tag, asset.content_type, 'github-releases', String(asset.size));
    }
    let upstream = await api(`/repos/${repo}/releases/assets/${asset.id}`, true);
    const location = upstream.headers.get('Location');
    if (location && upstream.status >= 300 && upstream.status < 400) {
      void upstream.body?.cancel().catch(() => {});
      const target = new URL(location, upstream.url || 'https://api.github.com');
      const mirrored = mirrorDownloadUrl && target.origin === new URL(mirrorDownloadUrl).origin;
      if (target.protocol !== 'https:' || (!mirrored && !target.hostname.endsWith('.githubusercontent.com'))) {
        throw new Error('Unexpected asset host');
      }
      // Signed URLs authorize the file request. Do not forward the API token.
      upstream = await timed('cdn', fetch(target.href, { headers, cache: 'no-store', redirect: 'follow' }));
    }
    if (!clientRange && !upstream.ok && !context.privateRepo && !mirrorDownloadUrl) {
      const browser = await publicStream(releaseDownloadUrl(repo, tag, name));
      if (browser) {
        void upstream.body?.cancel().catch(() => {});
        return browser;
      }
    }

    if (upstream.status === 416 && clientRange) {
      await upstream.body?.cancel();
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${asset.size}`, "Cache-Control": "no-store" } });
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
      clientRange !== null && upstream.status === 206,
    );
  } catch {
    return json(
      { error: "fetch_failed" },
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
