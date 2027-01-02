import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

/**
 * Dev-only stand-ins for the release / store APIs.
 *
 * `astro dev` never runs `functions/`, so on localhost the download page's
 * `/api/releases*`, `/api/appstore/latest` and `/api/msstore/latest` calls all
 * fail and the page shows only its error fallback. This serves snapshots of the
 * production responses from `tools/dev-fixtures/` instead, so the real layout
 * (asset lists, store versions, paged changelog) can be seen locally.
 *
 * `apply: 'serve'` keeps it out of `astro build`. Refresh a snapshot by
 * re-downloading the matching URL from www.whu.sb into the same file name:
 *   releases-latest.json   /api/releases/latest?prerelease=1
 *   releases-page-N.json   release fixtures pooled and sliced by page/per_page
 *   appstore-latest.json   /api/appstore/latest?connect=1
 *   msstore-latest.json    /api/msstore/latest
 *   cli-releases.json      /api/cli/releases
 * Set LT_DEV_FIXTURES=0 to turn it off (e.g. to see the failure state).
 */
export function devFixtures() {
  let dir = '';
  return {
    name: 'luotopia-dev-fixtures',
    apply: 'serve',
    configResolved(config) {
      dir = path.join(config.root, 'tools', 'dev-fixtures');
    },
    configureServer(server) {
      if (process.env.LT_DEV_FIXTURES === '0') return;
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        const url = new URL(req.url || '/', 'http://localhost');
        if (url.pathname === '/api/releases') {
          const seen = new Set();
          const all = [];
          for (let n = 1; existsSync(path.join(dir, `releases-page-${n}.json`)); n += 1) {
            const parsed = JSON.parse(readFileSync(path.join(dir, `releases-page-${n}.json`), 'utf8'));
            for (const item of parsed.items || []) {
              const key = item.tag || item.id;
              if (seen.has(key)) continue;
              seen.add(key);
              all.push(item);
            }
          }
          const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10) || 1);
          const perPage = Math.min(30, Math.max(1, parseInt(url.searchParams.get('per_page') || '10', 10) || 10));
          const start = (page - 1) * perPage;
          const payload = JSON.stringify({
            page,
            perPage,
            hasPrev: page > 1,
            hasNext: start + perPage < all.length,
            items: all.slice(start, start + perPage),
          });
          res.setHeader('content-type', 'application/json; charset=utf-8');
          res.setHeader('cache-control', 'no-store');
          return res.end(req.method === 'HEAD' ? undefined : payload);
        }

        let file = null;
        if (url.pathname === '/api/releases/latest') file = 'releases-latest.json';
        else if (url.pathname === '/api/appstore/latest') file = 'appstore-latest.json';
        else if (url.pathname === '/api/msstore/latest') file = 'msstore-latest.json';
        else if (url.pathname === '/api/cli/releases') file = 'cli-releases.json';
        if (!file) return next();

        const full = path.join(dir, file);
        res.setHeader('content-type', 'application/json; charset=utf-8');
        res.setHeader('cache-control', 'no-store');
        if (!existsSync(full)) {
          res.statusCode = 404;
          return res.end(JSON.stringify({ error: 'no_fixture', file }));
        }
        res.end(req.method === 'HEAD' ? undefined : readFileSync(full));
      });
    },
  };
}
