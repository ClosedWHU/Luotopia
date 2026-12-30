/*
 * The origin that first-wave static assets are rewritten to in the built HTML
 * (`cdnAssetUrls` in astro.config.mjs) and that the same-origin fallback in
 * BaseLayout watches. Shared so the rewrite and the fallback can never
 * disagree about which host counts as "the CDN".
 */

export const DEFAULT_ASSET_CDN_ORIGIN = 'https://whu-homepage-esa.tsinbei.cn';

/**
 * @param {string | undefined} raw `ASSET_CDN_ORIGIN` from the build environment
 * @returns {string}
 */
export function resolveAssetCdnOrigin(raw) {
  const configured = (raw ?? '').trim();
  if (!configured) return DEFAULT_ASSET_CDN_ORIGIN;
  try {
    const url = new URL(configured);
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
      throw new Error('must be an HTTPS origin without a path, query, or fragment');
    }
    return url.origin;
  } catch (error) {
    throw new Error(`ASSET_CDN_ORIGIN ${error.message}`);
  }
}
