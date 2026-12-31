import { GH_API_CACHE_TTL, type GhAsset, type GhRelease } from './github-releases';

type Context = { request?: Request; waitUntil?: (task: Promise<void>) => void };
type Asset = Pick<GhAsset, 'id' | 'name' | 'size' | 'content_type'>;

function storage(context: Context, repo: string, tag: string) {
  const cache = (globalThis.caches as (CacheStorage & { default?: Cache }) | undefined)?.default;
  if (!cache || !context.request || !context.waitUntil) return;
  const key = new URL(`/__release-assets/v1/${encodeURIComponent(repo)}/${encodeURIComponent(tag)}`, context.request.url);
  return { cache, key: key.href };
}

// Keep only published asset metadata at the serving POP. Never store tokens,
// signed URLs, release notes or binary bodies in this cache.
export function rememberRelease(context: Context, repo: string, release: GhRelease) {
  if (release.draft || !release.tag_name || !release.assets?.length) return;
  const store = storage(context, repo, release.tag_name);
  if (!store) return;
  const assets = release.assets.map(({ id, name, size, content_type }) => ({ id, name, size, content_type }));
  const response = new Response(JSON.stringify(assets), {
    headers: { 'Cache-Control': `public, max-age=${GH_API_CACHE_TTL}`, 'Content-Type': 'application/json' },
  });
  context.waitUntil!(store.cache.put(store.key, response).catch(() => {}));
}

export async function cachedAsset(context: Context, repo: string, tag: string, name: string) {
  const store = storage(context, repo, tag);
  if (!store) return;
  try {
    const hit = await store.cache.match(store.key);
    if (!hit) return;
    const assets = await hit.json() as Asset[];
    return assets.find(a => a.name === name && Number.isSafeInteger(a.id) && a.id > 0 && Number.isSafeInteger(a.size) && a.size > 0);
  } catch {
    return;
  }
}
