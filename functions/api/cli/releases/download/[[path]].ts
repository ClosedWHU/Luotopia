/** Authenticated download proxy for published CLI assets in the private repo. */
import { onRequestGet as download, onRequestHead as head } from "../../../../lib/release-download";
import { json } from "../../../../lib/github-releases";

export async function onRequestGet(context: {
  request: Request;
  env: { GITHUB_TOKEN?: string; GITHUB_MIRROR?: string };
  params: { path?: string | string[] };
}): Promise<Response> {
  if (!context.env.GITHUB_TOKEN) return json({ error: "not_configured" }, 503, { "Cache-Control": "no-store" });
  const path = context.params.path;
  const name = Array.isArray(path) ? path[path.length - 1] : path?.split("/").pop();
  if (!name || !/^(?:luotopia(-cli)?-|SHA256SUMS-)(windows|linux|darwin)-[A-Za-z0-9._-]+$/.test(name)) {
    return json({ error: "not_found" }, 404, { "Cache-Control": "no-store" });
  }
  const handler = context.request.method === "HEAD" ? head : download;
  return handler({
    ...context,
    // The public CLI download page reads published assets from a private repo.
    mirrorWithCredential: true,
    env: { GITHUB_TOKEN: context.env.GITHUB_TOKEN, GITHUB_MIRROR: context.env.GITHUB_MIRROR, REPO: "ClosedWHU/Luotopia-CLI", GITHUB_ASSET_MIRROR: "" },
  });
}

export const onRequestHead = onRequestGet;
