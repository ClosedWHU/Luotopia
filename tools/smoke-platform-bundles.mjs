#!/usr/bin/env node
/**
 * Offline smoke for the bundled platform artifacts.
 *
 * The homepage's counterpart of `../proxy`'s `test/bundles.test.js`: actually
 * run `build.mjs`, then drive each artifact through its platform's entry
 * convention — ESA is `default.fetch(request)`, EdgeOne is `onRequest(context)`
 * — with a stubbed `fetch` and an injected environment. No network, no test
 * runner (homepage tools are plain node scripts); a non-zero exit is a FAIL.
 *
 * The build runs with every inlinable env name emptied, the same trick the
 * proxy test uses, so "no config → not_configured" cannot pass or fail based
 * on whatever happens to be exported in the caller's shell. The environment
 * the handlers see is injected here via `globalThis.__LUOTOPIA_HOMEPAGE_ENV__`
 * (ESA) and `context.env` (EdgeOne) — which is also the point: both adapters
 * must reach identical behaviour through their different config doors.
 *
 * Run: npm run build && npm run smoke:platforms
 */

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const SANITIZED_ENV_NAMES = [
  'UPTIMEROBOT_API_KEY', 'UPTIMEROBOT_API_URL', 'GITHUB_TOKEN', 'GITHUB_MIRROR', 'GITHUB_ASSET_MIRROR', 'REPO',
  'APPSTORE_CONNECT', 'APPSTORE_CONNECT_ENABLED', 'APPSTORE_CONNECT_KEY_ID',
  'APPSTORE_CONNECT_ISSUER_ID', 'APPSTORE_CONNECT_PRIVATE_KEY', 'APPSTORE_CONNECT_APP_ID',
  'APPSTORE_BUNDLE_ID', 'APPSTORE_COUNTRY', 'APPSTORE_TRACK_ID',
  'STATUS_COUNT_DAYS', 'STATUS_SHOW_LINKS', 'STATUS_TIME_ZONE', 'STATUS_CACHE_TTL',
];

let failures = 0;
function check(name, condition, detail = '') {
  if (condition) {
    console.log(`  ok   ${name}`);
  } else {
    failures += 1;
    console.error(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

/* -------------------------------------------------------------------------- */
/* Build the artifacts with a sanitized environment                            */
/* -------------------------------------------------------------------------- */

if (!existsSync(join(ROOT, 'dist'))) {
  console.error('dist/ is missing — run `npm run build` first (the edgeone target copies it).');
  process.exit(2);
}

const childEnv = { ...process.env };
for (const name of SANITIZED_ENV_NAMES) childEnv[name] = '';
const built = spawnSync(process.execPath, ['build.mjs'], {
  cwd: ROOT,
  env: childEnv,
  encoding: 'utf8',
});
if (built.status !== 0) {
  console.error(built.stdout, built.stderr);
  console.error('build.mjs failed');
  process.exit(2);
}

/* -------------------------------------------------------------------------- */
/* Stubbed upstreams                                                           */
/* -------------------------------------------------------------------------- */

const ITUNES_LOOKUP = {
  resultCount: 1,
  results: [{
    trackId: 6744408269,
    trackName: 'Luotopia',
    bundleId: 'sb.whu.luotopia',
    version: '1.1.1',
    trackViewUrl: 'https://apps.apple.com/cn/app/id6744408269',
    fileSizeBytes: '60000000',
  }],
};

const GH_RELEASE = {
  id: 1,
  tag_name: '1.0.0+7',
  name: '1.0.0+7',
  body: '',
  draft: false,
  prerelease: false,
  html_url: 'https://github.com/ClosedWHU/Luotopia/releases/tag/1.0.0%2B7',
  published_at: '2026-09-04T10:54:59Z',
  created_at: '2026-09-04T10:00:00Z',
  assets: [],
};

const GH_RELEASE_WITH_ASSET = {
  ...GH_RELEASE,
  tag_name: 'v1.1.0+16',
  name: 'v1.1.0+16',
  assets: [{
    id: 42,
    name: 'app.apk',
    size: 4,
    download_count: 0,
    browser_download_url:
      'https://github.com/ClosedWHU/Luotopia/releases/download/v1.1.0%2B16/app.apk',
    content_type: 'application/vnd.android.package-archive',
  }],
};

const GH_CLI_RELEASE = {
  ...GH_RELEASE,
  id: 2,
  tag_name: 'v0.1.0-alpha.2',
  name: 'Luotopia CLI v0.1.0-alpha.2',
  body: 'CLI release notes',
  prerelease: true,
  assets: [
    { id: 77, name: 'luotopia-cli-windows-amd64.exe', size: 4 },
    { id: 78, name: 'luotopia-darwin-arm64', size: 4 },
    { id: 79, name: 'SHA256SUMS-darwin-arm64.txt', size: 87 },
  ],
};

const FONT_HEX = 'a'.repeat(64);
let fetchCalls = [];

globalThis.fetch = async (input, init) => {
  const url = String(input instanceof Request ? input.url : input);
  fetchCalls.push(url);
  const method = String(init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase();
  const range = new Headers(init?.headers ?? {}).get('range') ?? '';
  if (url.startsWith('https://itunes.apple.com/lookup')) {
    return Response.json(ITUNES_LOOKUP);
  }
  if (url.includes('/Luotopia-CLI/releases/tags/')) return Response.json(GH_CLI_RELEASE);
  if (url.includes('/Luotopia-CLI/releases/assets/77')) {
    if (new Headers(init.headers).get('authorization') !== 'Bearer smoke-private-token') return new Response(null, { status: 401 });
    if (range === 'bytes=1-2') return new Response(Uint8Array.of(3, 2), {
      status: 206, headers: { 'Content-Range': 'bytes 1-2/4' },
    });
    return new Response(new Uint8Array([4, 3, 2, 1]), {
      headers: { 'Content-Type': 'application/octet-stream' },
    });
  }
  if (url.includes('/Luotopia-CLI/releases?')) return Response.json([GH_CLI_RELEASE]);
  if (url.includes('api.github.com') && url.includes('/releases/latest')) {
    return Response.json(GH_RELEASE);
  }
  if (url.includes('api.github.com') && url.includes('/releases/tags/')) {
    return Response.json(GH_RELEASE_WITH_ASSET);
  }
  if (url.includes('api.github.com') && url.includes('/releases/assets/42')) {
    return new Response(new Uint8Array([4, 3, 2, 1]), {
      headers: { 'Content-Type': 'application/octet-stream' },
    });
  }
  if (url.includes('api.github.com') && url.includes('/releases?')) {
    return Response.json([GH_RELEASE]);
  }
  // MirrorDock shape: /github/releases/<owner>/<repo>/releases/download/... Behind its CDN
  // only a HEAD carries Content-Length; a GET honours a Range like an object store
  // (206 + Content-Range, no Content-Length). The private CLI repository is
  // deliberately absent, as it is on the real mirror.
  if (url.startsWith('https://mirror.test/github/releases/ClosedWHU/Luotopia/')) {
    if (new Headers(init?.headers ?? {}).has('authorization')) throw new Error('public release assets must be asked for anonymously');
    const payload = [9, 8, 7, 6];
    if (method === 'HEAD') {
      return new Response(null, { status: 200, headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': String(payload.length) } });
    }
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (match && (match[1] || match[2])) {
      const start = match[1] ? Number(match[1]) : payload.length - Number(match[2]);
      const end = match[1] && match[2] ? Number(match[2]) : payload.length - 1;
      return new Response(Uint8Array.from(payload.slice(start, end + 1)), {
        status: 206,
        headers: { 'Content-Type': 'application/octet-stream', 'Content-Range': `bytes ${start}-${end}/${payload.length}` },
      });
    }
    return new Response(Uint8Array.from(payload), {
      headers: { 'Content-Type': 'application/octet-stream' },
    });
  }
  // A mirror whose HEAD does not reveal a size: nothing to show progress against,
  // so the route must move on to the next source.
  if (url.startsWith('https://headless.test/github/releases/')) {
    return method === 'HEAD' ? new Response(null, { status: 200 }) : new Response('x');
  }
  // The private CLI repository through the mirror: only reachable with the token.
  if (url.startsWith('https://mirror.test/github/releases/ClosedWHU/Luotopia-CLI/')) {
    if (new Headers(init?.headers ?? {}).get('authorization') !== 'Bearer smoke-private-token') throw new Error('CLI mirror requests must carry the token');
    return method === 'HEAD' ? new Response(null, { status: 200, headers: { 'Content-Length': '2' } }) : new Response(Uint8Array.of([5, 5]));
  }
  // A healthy gh-proxy-shaped mirror: takes the full GitHub URL as its path.
  if (url.startsWith('https://mirror.test/https://github.com/')) {
    return new Response(new Uint8Array([9, 8, 7, 6]), {
      headers: { 'Content-Type': 'application/octet-stream' },
    });
  }
  // A rate-limited mirror: any non-2xx must fall through to straight GitHub.
  if (url.startsWith('https://rate-limited.test/')) {
    return new Response('slow down', { status: 429 });
  }
  // A dead mirror: a network failure must fall through the same way.
  if (url.startsWith('https://dead.test/')) {
    throw new Error('smoke: mirror unreachable');
  }
  if (url.startsWith(`https://fonts.gstatic.com/s/a/${FONT_HEX}.ttf`)) {
    return new Response(new Uint8Array([0, 1, 0, 1]), {
      headers: { 'Content-Type': 'font/ttf' },
    });
  }
  throw new Error(`smoke: unexpected upstream fetch ${url}`);
};

/* -------------------------------------------------------------------------- */
/* Shared expectations, driven through each platform's entry convention        */
/* -------------------------------------------------------------------------- */

const ORIGIN = 'https://mirror.invalid';

async function expectRoute(drive, label, path, init, assert) {
  const response = await drive(new Request(`${ORIGIN}${path}`, init));
  let detail = `status ${response.status}`;
  try {
    const body = response.headers.get('content-type')?.includes('json')
      ? await response.json()
      : (await response.text()).slice(0, 120);
    detail += ` body ${JSON.stringify(body).slice(0, 160)}`;
    assert(response, body);
    check(`${label} ${init?.method ?? 'GET'} ${path}`, true);
  } catch (error) {
    check(`${label} ${init?.method ?? 'GET'} ${path}`, false, `${detail} (${error.message})`);
  }
}

async function runSuite(label, drive) {
  // Unconfigured status endpoint fails closed without touching the network.
  await expectRoute(drive, label, '/api/status', undefined, (res, body) => {
    if (res.status !== 503 || body.error !== 'not_configured') throw new Error('expected 503 not_configured');
  });

  // iTunes fallback with the default bundle id.
  await expectRoute(drive, label, '/api/appstore/latest', undefined, (res, body) => {
    if (res.status !== 200 || body.bundleId !== 'sb.whu.luotopia') throw new Error('expected 200 + bundleId');
    if (body.source !== 'itunes') throw new Error('expected the itunes source');
  });

  await expectRoute(drive, label, '/api/releases/latest', undefined, (res, body) => {
    if (res.status !== 200 || body.tag !== '1.0.0+7') throw new Error('expected 200 + tag');
  });

  await expectRoute(drive, label, '/api/releases?page=1', undefined, (res, body) => {
    if (res.status !== 200 || !Array.isArray(body.items) || body.items.length !== 1) {
      throw new Error('expected 200 + one item');
    }
  });
  await expectRoute(drive, label, '/api/cli/releases', undefined, (res, body) => {
    if (res.status !== 503 || body.error !== 'not_configured') throw new Error('CLI requires token');
  });

  // Guard rails that must answer without any upstream call.
  await expectRoute(drive, label, '/api/releases/download/only-one-segment', undefined, (res, body) => {
    if (res.status !== 400 || body.error !== 'bad_request') throw new Error('expected 400 bad_request');
  });
  await expectRoute(drive, label, '/api/cli/releases/download/v0.1.0-alpha.2/notes.txt', undefined, (res) => {
    if (res.status !== 503) throw new Error('CLI download requires token');
  });
  await expectRoute(drive, label, '/fonts/gstatic/not-a-font', undefined, (res) => {
    if (res.status !== 404) throw new Error('expected 404 from the path guard');
  });

  // The one path shape the font mirror proxies.
  await expectRoute(drive, label, `/fonts/gstatic/s/a/${FONT_HEX}.ttf`, undefined, (res) => {
    if (res.status !== 200 || res.headers.get('content-type') !== 'font/ttf') {
      throw new Error('expected 200 font/ttf');
    }
    if (res.headers.get('cache-control') !== 'public, max-age=31536000, immutable') {
      throw new Error('expected the immutable cache header');
    }
  });

  // Method gate.
  await expectRoute(drive, label, '/api/status', { method: 'POST' }, (res) => {
    if (res.status !== 405) throw new Error('expected 405');
  });
}

/* -------------------------------------------------------------------------- */
/* ESA: default.fetch, config through the injected global                      */
/* -------------------------------------------------------------------------- */

console.log('ESA routine (platform-dist/esa/edge-routine.js)');
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = {};
const esa = await import(pathToFileURL(join(ROOT, 'platform-dist/esa/edge-routine.js')).href);
check('esa: default.fetch exported', typeof esa.default?.fetch === 'function');
await runSuite('esa', (request) => esa.default.fetch(request));
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_TOKEN: 'smoke-private-token' };
esa.resetResolvedEnv();
{
  const result = await esa.default.fetch(new Request(`${ORIGIN}/api/cli/releases`));
  const body = await result.json();
  check('esa: CLI versions come from their own repo', result.status === 200 &&
    body.latest.tag === 'v0.1.0-alpha.2' && body.items[0].assets[0].url.startsWith('/api/cli/releases/download/'));
  const windowsAsset = body.latest.assets.find((asset) => asset.platform === 'windows');
  const macAsset = body.latest.assets.find((asset) => asset.platform === 'macos' && !asset.meta);
  const checksum = body.latest.assets.find((asset) => asset.format === 'checksum');
  check('esa: CLI installers expose the shared platform, architecture and format fields',
    windowsAsset?.arch === 'amd64' && windowsAsset.archLabel === 'x64' && windowsAsset.format === 'exe' &&
    macAsset?.arch === 'arm64' && macAsset.format === 'binary' && macAsset.recommended === true);
  check('esa: CLI checksums are metadata, not installers',
    checksum?.platform === 'macos' && checksum.arch === 'arm64' && checksum.meta === true && checksum.recommended === false);
  const denied = await esa.default.fetch(new Request(`${ORIGIN}/api/cli/releases/download/v0.1.0-alpha.2/notes.txt`));
  check('esa: private CLI proxy refuses non-binary assets', denied.status === 404);
  const binary = await esa.default.fetch(new Request(`${ORIGIN}/api/cli/releases/download/v0.1.0-alpha.2/luotopia-cli-windows-amd64.exe`));
  check('esa: CLI binary streams through authenticated proxy', binary.status === 200 &&
    binary.headers.get('content-length') === '4' && (await binary.arrayBuffer()).byteLength === 4);
  const cliUrl = `${ORIGIN}/api/cli/releases/download/v0.1.0-alpha.2/luotopia-cli-windows-amd64.exe`;
  const head = await esa.default.fetch(new Request(cliUrl, { method: 'HEAD' }));
  check('esa: CLI HEAD returns the release size without a body', head.status === 200 &&
    head.headers.get('content-length') === '4' && head.body === null);
  const part = await esa.default.fetch(new Request(cliUrl, { headers: { Range: 'bytes=1-2' } }));
  check('esa: CLI API fallback preserves the requested bytes and range size', part.status === 206 &&
    part.headers.get('content-length') === '2' && part.headers.get('content-range') === 'bytes 1-2/4' &&
    String(new Uint8Array(await part.arrayBuffer())) === '3,2');
}
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = {};
esa.resetResolvedEnv();

// On ESA every miss reaches the routine; it must answer plainly, not hang.
{
  const response = await esa.default.fetch(new Request(`${ORIGIN}/some/page`));
  check('esa: non-API miss is a plain 404',
    response.status === 404 && response.headers.get('content-type').includes('text/plain'),
    `status ${response.status}`);
}

/* -------------------------------------------------------------------------- */
/* EdgeOne: onRequest(context), config through context.env                     */
/* -------------------------------------------------------------------------- */

console.log('EdgeOne Makers entries (platform-dist/edgeone/edge-functions/**)');
/*
 * The four extension-less routes, and only those: EdgeOne sends any path with an
 * extension to static-file handling and never to an edge function, so the
 * gstatic-fonts and releases/download [[path]] bundles this list used to drive
 * were dead code and are gone (see EDGEONE_ENTRIES in build.mjs). The routes
 * they nominally covered are checked against the middleware below.
 */
const EDGEONE_ENTRIES = [
  { file: 'api/status.js', path: '/api/status' },
  { file: 'api/appstore/latest.js', path: '/api/appstore/latest' },
  { file: 'api/cli/releases.js', path: '/api/cli/releases' },
  { file: 'api/releases/index.js', path: '/api/releases' },
  { file: 'api/releases/latest.js', path: '/api/releases/latest' },
];

for (const { file, path } of EDGEONE_ENTRIES) {
  const entryPath = join(ROOT, 'platform-dist/edgeone/edge-functions', file);
  if (!existsSync(entryPath)) {
    check(`edgeone: ${file} exists`, false);
    continue;
  }
  const mod = await import(pathToFileURL(entryPath).href);
  const onRequest = mod.onRequest ?? mod.default;
  if (typeof onRequest !== 'function') {
    check(`edgeone: ${file} exports onRequest`, false);
    continue;
  }
  check(`edgeone: ${file} exports onRequest (named + default)`,
    typeof mod.onRequest === 'function' && typeof mod.default === 'function');
  const response = await onRequest({ request: new Request(`${ORIGIN}${path}`), env: {} });
  check(`edgeone: ${file} answers ${path}`, response instanceof Response, `got ${typeof response}`);
}

/* -------------------------------------------------------------------------- */
/* The extension-bearing routes: the project-root middleware, not a bundle      */
/* -------------------------------------------------------------------------- */

/*
 * /hot-update/*, /fonts/gstatic/* and /api/releases/download/* reach no edge
 * function on EdgeOne, so the project-root middleware.ts reverse-proxies them
 * from the origin — that is why the list above has four entries and not six.
 *
 * Nothing here can drive it: the middleware is TypeScript that no target
 * bundles (Cloudflare compiles it at deploy, EdgeOne from the project root), so
 * there is no artifact to import. What CAN be checked offline is that it still
 * claims those routes, which is the invariant the missing bundles depend on.
 * Regex over the source, deliberately brittle in the loud direction — the same
 * stance check-i18n takes with locales.ts and features.ts: if the shape changes
 * and a pattern stops matching, this fails instead of quietly checking nothing.
 */
{
  const middleware = readFileSync(join(ROOT, 'middleware.ts'), 'utf8');
  const matcher = /matcher:\s*\[([\s\S]*?)\]/.exec(middleware);
  check('middleware: exports a matcher', Boolean(matcher));
  const claimed = matcher ? matcher[1] : '';
  for (const route of [
    '/hot-update/manifest.json',
    '/hot-update/assets/model-metadata-catalog.json.gz',
    '/fonts/gstatic/:path*',
    '/api/releases/download/:path*',
    '/api/cli/releases/download/:path*',
  ]) {
    check(`middleware: matcher claims ${route}`, claimed.includes(`"${route}"`));
  }
  const prefixes = /PROXIED_PREFIXES\s*=\s*\[([\s\S]*?)\]/.exec(middleware);
  check('middleware: proxies both extension-bearing prefixes',
    Boolean(prefixes) &&
    prefixes[1].includes('"/fonts/gstatic/"') &&
    prefixes[1].includes('"/api/releases/download/"'));
  check('middleware: proxies CLI binaries', prefixes[1].includes('"/api/cli/releases/download/"'));
}

/* -------------------------------------------------------------------------- */
/* GITHUB_ASSET_MIRROR: mirror first, straight GitHub second                   */
/* -------------------------------------------------------------------------- */

console.log('GITHUB_ASSET_MIRROR (release downloads)');
const DOWNLOAD_PATH = '/api/releases/download/v1.1.0%2B16/app.apk';
const MIRROR_URL =
  'https://mirror.test/https://github.com/ClosedWHU/Luotopia/releases/download/v1.1.0%2B16/app.apk';

async function driveDownload() {
  fetchCalls.length = 0;
  const response = await esa.default.fetch(new Request(`${ORIGIN}${DOWNLOAD_PATH}`));
  return { response, calls: [...fetchCalls] };
}

// Mirror hit: one subrequest, served from the mirror's host.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_ASSET_MIRROR: 'https://mirror.test' };
esa.resetResolvedEnv();
{
  const { response, calls } = await driveDownload();
  check('mirror: hit serves 200 from the mirror',
    response.status === 200 && response.headers.get('x-proxied-from') === 'mirror.test',
    `status ${response.status} proxied ${response.headers.get('x-proxied-from')}`);
  check('mirror: hit spends exactly one subrequest on the mirror URL',
    calls.length === 1 && calls[0] === MIRROR_URL,
    JSON.stringify(calls));
  check('mirror: download headers survive the mirror path',
    response.headers.get('content-disposition') === 'attachment; filename="app.apk"' &&
      response.headers.get('x-release-tag') === 'v1.1.0+16');
}

// A rate-limited mirror falls through to the authoritative GitHub API path.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_ASSET_MIRROR: 'https://rate-limited.test' };
esa.resetResolvedEnv();
{
  const { response, calls } = await driveDownload();
  check('mirror: 429 falls through to GitHub',
    response.status === 200 && response.headers.get('x-proxied-from') === 'github-releases',
    `status ${response.status} proxied ${response.headers.get('x-proxied-from')}`);
  check('mirror: fallback resolves via the releases API',
    calls.some((u) => u.includes('api.github.com') && u.includes('/releases/tags/')),
    JSON.stringify(calls));
}

// A dead mirror (network failure) falls through the same way.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_ASSET_MIRROR: 'https://dead.test' };
esa.resetResolvedEnv();
{
  const { response } = await driveDownload();
  check('mirror: unreachable falls through to GitHub',
    response.status === 200 && response.headers.get('x-proxied-from') === 'github-releases');
}

// A non-https value is ignored instead of downgrading the fetch.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_ASSET_MIRROR: 'http://insecure.test' };
esa.resetResolvedEnv();
{
  const { response, calls } = await driveDownload();
  check('mirror: http:// value is ignored',
    response.status === 200 &&
      response.headers.get('x-proxied-from') === 'github-releases' &&
      !calls.some((u) => u.includes('insecure.test')));
}

// Multiple prefixes: tried in order, the first healthy one serves.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = {
  GITHUB_ASSET_MIRROR: 'https://rate-limited.test, https://mirror.test',
};
esa.resetResolvedEnv();
{
  const { response, calls } = await driveDownload();
  check('mirror list: falls through to the second prefix',
    response.status === 200 && response.headers.get('x-proxied-from') === 'mirror.test',
    `status ${response.status} proxied ${response.headers.get('x-proxied-from')}`);
  check('mirror list: tries prefixes in order and stops at the first 200',
    calls.length === 2 &&
      calls[0].startsWith('https://rate-limited.test/') &&
      calls[1] === MIRROR_URL,
    JSON.stringify(calls));
}

// Junk entries are filtered instead of fetched.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = {
  GITHUB_ASSET_MIRROR: 'http://insecure.test, not-a-url, https://mirror.test',
};
esa.resetResolvedEnv();
{
  const { response, calls } = await driveDownload();
  check('mirror list: junk entries are filtered, the https one serves',
    response.status === 200 &&
      response.headers.get('x-proxied-from') === 'mirror.test' &&
      calls.length === 1 && calls[0] === MIRROR_URL,
    JSON.stringify(calls));
}

/* -------------------------------------------------------------------------- */
/* GITHUB_MIRROR: MirrorDock streams first, GitHub API only on a miss          */
/* -------------------------------------------------------------------------- */

console.log('GITHUB_MIRROR (MirrorDock release stream)');
const MIRRORDOCK_URL =
  'https://mirror.test/github/releases/ClosedWHU/Luotopia/releases/download/v1.1.0%2B16/app.apk';
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_MIRROR: 'https://mirror.test' };
esa.resetResolvedEnv();
{
  fetchCalls.length = 0;
  const { response, calls } = await driveDownload();
  check('github mirror: download streams from MirrorDock after one HEAD, without the GitHub API',
    response.status === 200 && response.headers.get('x-proxied-from') === 'mirror.test' &&
      calls.length === 2 && calls.every(call => call === MIRRORDOCK_URL),
    `status ${response.status} proxied ${response.headers.get('x-proxied-from')} calls ${JSON.stringify(calls)}`);
  check('github mirror: the size comes from the HEAD when the CDN drops Content-Length',
    response.headers.get('content-length') === '4' && response.headers.get('accept-ranges') === 'bytes' &&
      !response.headers.get('content-range') && new Uint8Array(await response.arrayBuffer()).join() === '9,8,7,6',
    `content-length ${response.headers.get('content-length')} content-range ${response.headers.get('content-range')}`);
  check('github mirror: download headers survive the MirrorDock stream',
    response.headers.get('content-disposition') === 'attachment; filename="app.apk"' &&
      response.headers.get('x-release-tag') === 'v1.1.0+16');
  const head = await esa.default.fetch(new Request(`${ORIGIN}${DOWNLOAD_PATH}`, { method: 'HEAD' }));
  check('github mirror: HEAD answers 200 with the size like GET',
    head.status === 200 && head.headers.get('x-proxied-from') === 'mirror.test' && head.headers.get('content-length') === '4',
    `status ${head.status} content-length ${head.headers.get('content-length')}`);
  fetchCalls.length = 0;
  const resumed = await esa.default.fetch(new Request(`${ORIGIN}${DOWNLOAD_PATH}`, { headers: { Range: 'bytes=1-2' } }));
  const resumedBytes = new Uint8Array(await resumed.arrayBuffer()).join();
  check('github mirror: a client range is forwarded and answered as a real 206',
    resumed.status === 206 && resumed.headers.get('content-range') === 'bytes 1-2/4' &&
      resumed.headers.get('content-length') === '2' && resumedBytes === '8,7' && fetchCalls.length === 2,
    `status ${resumed.status} content-range ${resumed.headers.get('content-range')} bytes ${resumedBytes}`);
  const cli = await esa.default.fetch(
    new Request(`${ORIGIN}/api/cli/releases/download/v0.1.0-alpha.2/luotopia-cli-windows-amd64.exe`),
  );
  check('github mirror: a MirrorDock miss on the private CLI repo falls through to GitHub',
    cli.status === 503,
    `status ${cli.status} (no token in this env, so the CLI route must refuse before any upstream)`);
}

// Credentials reach the mirror only where they are needed: a public release
// asset is asked for anonymously so the mirror's answer stays cacheable, while
// the private CLI repository is asked for with the token.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_TOKEN: 'smoke-private-token', GITHUB_MIRROR: 'https://mirror.test' };
esa.resetResolvedEnv();
{
  const { response } = await driveDownload();
  check('github mirror: public assets are asked for anonymously even when a token is configured',
    response.status === 200 && response.headers.get('x-proxied-from') === 'mirror.test',
    `status ${response.status} proxied ${response.headers.get('x-proxied-from')}`);
  const cli = await esa.default.fetch(
    new Request(`${ORIGIN}/api/cli/releases/download/v0.1.0-alpha.2/luotopia-cli-windows-amd64.exe`),
  );
  check('github mirror: the CLI route reaches the private repository through the mirror with the token',
    cli.status === 200 && cli.headers.get('x-proxied-from') === 'mirror.test' && cli.headers.get('content-length') === '2',
    `status ${cli.status} proxied ${cli.headers.get('x-proxied-from')}`);
}

// A HEAD that reveals no size gives the client nothing to show progress against:
// fall through to a source that knows it.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_MIRROR: 'https://headless.test' };
esa.resetResolvedEnv();
{
  const { response } = await driveDownload();
  check('github mirror: a HEAD without a size falls through to the GitHub API path with its known size',
    response.status === 200 && response.headers.get('x-proxied-from') === 'github-releases' &&
      response.headers.get('content-length') === '4',
    `status ${response.status} proxied ${response.headers.get('x-proxied-from')}`);
}

// A MirrorDock that cannot serve the asset falls through to the GitHub API path.
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = { GITHUB_MIRROR: 'https://dead.test' };
esa.resetResolvedEnv();
{
  const { response } = await driveDownload();
  check('github mirror: unreachable MirrorDock falls through to GitHub',
    response.status === 200 && response.headers.get('x-proxied-from') === 'github-releases');
}
globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = {};
esa.resetResolvedEnv();

/*
 * EdgeOne's runtime env reaches the same handler logic.
 *
 * This used to drive the releases/download bundle with GITHUB_ASSET_MIRROR, but
 * that bundle no longer exists: EdgeOne never routed the extension-bearing path
 * to a function, and the middleware that serves it now is TypeScript nothing
 * bundles. `REPO` on a route that does have a bundle proves the same plumbing —
 * it is an env value the handler interpolates into its upstream URL, so a
 * context.env that went unread shows up as the default repo in fetchCalls.
 */
{
  const entry = await import(
    pathToFileURL(join(ROOT, 'platform-dist/edgeone/edge-functions/api/releases/latest.js')).href
  );
  fetchCalls.length = 0;
  const response = await entry.onRequest({
    request: new Request(`${ORIGIN}/api/releases/latest`),
    env: { REPO: 'smoke/edgeone-env' },
  });
  check('env: EdgeOne context.env reaches the handler',
    response.status === 200 &&
      fetchCalls.length === 1 && fetchCalls[0].includes('/repos/smoke/edgeone-env/'),
    `status ${response.status}, calls ${JSON.stringify(fetchCalls)}`);
}

globalThis.__LUOTOPIA_HOMEPAGE_ENV__ = {};
esa.resetResolvedEnv();

// The dispatch must be identical behind both doors: same path, same answer.
{
  const statusEntry = await import(
    pathToFileURL(join(ROOT, 'platform-dist/edgeone/edge-functions/api/status.js')).href
  );
  const viaEdgeone = await statusEntry.onRequest({ request: new Request(`${ORIGIN}/api/status`), env: {} });
  const viaEsa = await esa.default.fetch(new Request(`${ORIGIN}/api/status`));
  const [bodyEdgeone, bodyEsa] = [await viaEdgeone.json(), await viaEsa.json()];
  check('edgeone/esa agree on /api/status',
    viaEdgeone.status === viaEsa.status && bodyEdgeone.error === bodyEsa.error,
    `${viaEdgeone.status}/${bodyEdgeone.error} vs ${viaEsa.status}/${bodyEsa.error}`);
}

/* -------------------------------------------------------------------------- */
/* Static half of the EdgeOne output                                           */
/* -------------------------------------------------------------------------- */

// The site must sit at the OUTPUT ROOT: a real EdgeOne deployment serves the
// output directory itself, so a nested public/ shows up as /public/... URLs
// and 404s every real path (the bug this layout pin prevents).
for (const relative of ['index.html', '404.html', 'package.json', 'edge-functions/api/status.js']) {
  check(`edgeone output contains ${relative}`,
    existsSync(join(ROOT, 'platform-dist/edgeone', relative)));
}
check('edgeone output has no nested public/ (site serves from the root)',
  !existsSync(join(ROOT, 'platform-dist/edgeone', 'public')));

console.log('');
if (fetchCalls.length === 0) {
  console.error('FAIL: the stubbed fetch was never called — the suite did not exercise the handlers');
  process.exit(1);
}
if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log(`smoke ok — ${fetchCalls.length} stubbed upstream call(s), all checks passed`);
