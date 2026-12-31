/**
 * GET /api/releases/latest?prerelease=1
 * Newest non-draft release. Default = GitHub "latest" (stable only).
 * prerelease=1 allows the newest release including pre-releases.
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

export async function onRequestGet(context: {
  request: Request;
  env: { REPO?: string; GITHUB_TOKEN?: string; GITHUB_MIRROR?: string };
  waitUntil?: (task: Promise<void>) => void;
}): Promise<Response> {
  const { request, env } = context;
  const url = new URL(request.url);
  const repo = env.REPO || "ClosedWHU/Luotopia";
  const token = env.GITHUB_TOKEN || "";
  const allowPre = url.searchParams.get("prerelease") === "1";

  try {
    if (!allowPre) {
       const res = await ghFetch(`/repos/${repo}/releases/latest`, token, { githubMirror: env.GITHUB_MIRROR });
      if (res.ok) {
        const data = (await res.json()) as GhRelease;
        if (!data.draft && !isPrerelease(data)) {
          rememberRelease(context, repo, data);
          return json(mapRelease(data), 200, apiCacheHeaders());
        }
      }
    }

     const listRes = await ghFetch(`/repos/${repo}/releases?per_page=15`, token, { githubMirror: env.GITHUB_MIRROR });
    if (!listRes.ok) {
      const text = await listRes.text();
      return json(
        { error: "github_error", status: listRes.status, message: text.slice(0, 200) },
        502,
        { "Cache-Control": "public, s-maxage=30" },
      );
    }
    const list = (await listRes.json()) as GhRelease[];
    const found = list
      .filter((r) => !r.draft && (allowPre || !isPrerelease(r)))
      .sort(compareReleasesNewestFirst)[0];
    if (!found) {
      return json({ error: "not_found", message: "No releases" }, 404, {
        "Cache-Control": "public, s-maxage=60",
      });
    }
    rememberRelease(context, repo, found);
    return json(mapRelease(found), 200, apiCacheHeaders());
  } catch (e) {
    return json(
      { error: "fetch_failed", message: e instanceof Error ? e.message : String(e) },
      502,
      { "Cache-Control": "no-store" },
    );
  }
}
