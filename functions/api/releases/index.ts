/**
 * GET /api/releases?page=1&per_page=10
 *
 * Env: REPO (default ClosedWHU/Luotopia), GITHUB_TOKEN (optional)
 */

import { rememberRelease } from "../../lib/release-asset-cache";
import {
  apiCacheHeaders,
  compareReleasesNewestFirst,
  ghFetch,
  isPrerelease,
  json,
  mapRelease,
  type GhRelease,
} from "../../lib/github-releases";

const BATCH_SIZE = 100;
const MAX_BATCHES = 3;

export async function onRequestGet(context: {
  request: Request;
  env: { REPO?: string; GITHUB_TOKEN?: string; GITHUB_MIRROR?: string };
  waitUntil?: (task: Promise<void>) => void;
}): Promise<Response> {
  const { request, env } = context;
  const url = new URL(request.url);
  const repo = env.REPO || "ClosedWHU/Luotopia";
  const token = env.GITHUB_TOKEN || "";

  const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10) || 1);
  const perPage = Math.min(
    30,
    Math.max(1, parseInt(url.searchParams.get("per_page") || "10", 10) || 10),
  );
  const includePrerelease = url.searchParams.get("prerelease") !== "0";
  const start = (page - 1) * perPage;

  try {
    const collected: GhRelease[] = [];
    let ghPage = 1;
    let lastBatchLen = 0;
    let lastLink = "";

    for (; ghPage <= MAX_BATCHES; ghPage += 1) {
      const res = await ghFetch(
        `/repos/${repo}/releases?page=${ghPage}&per_page=${BATCH_SIZE}`,
        token,
        { githubMirror: env.GITHUB_MIRROR },
      );

      if (!res.ok) {
        const text = await res.text();
        return json(
          { error: "github_error", status: res.status, message: text.slice(0, 200) },
          res.status === 403 ? 502 : res.status,
          { "Cache-Control": "public, s-maxage=30" },
        );
      }

      const batch = (await res.json()) as GhRelease[];
      lastBatchLen = batch.length;
      lastLink = res.headers.get("Link") || "";

      for (const r of batch) {
        if (r.draft) continue;
        if (!includePrerelease && isPrerelease(r)) continue;
        collected.push(r);
      }

      if (batch.length < BATCH_SIZE || collected.length >= start + perPage + 1) break;
    }

    collected.sort(compareReleasesNewestFirst);
    for (const item of collected.slice(0, 3)) rememberRelease(context, repo, item);

    const pageItems = collected.slice(start, start + perPage);
    const hasNext =
      collected.length > start + perPage ||
      (lastBatchLen === BATCH_SIZE && ghPage > MAX_BATCHES && lastLink.includes('rel="next"'));
    const hasPrev = page > 1;

    return json(
      {
        page,
        perPage,
        hasNext,
        hasPrev,
        items: pageItems.map(mapRelease),
      },
      200,
      apiCacheHeaders(),
    );
  } catch (e) {
    return json(
      { error: "fetch_failed", message: e instanceof Error ? e.message : String(e) },
      502,
      { "Cache-Control": "no-store" },
    );
  }
}
