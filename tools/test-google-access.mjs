import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { buildSync } from 'esbuild';

const { outputFiles } = buildSync({
  entryPoints: ['src/scripts/google-access.ts'], bundle: true, write: false,
  format: 'iife', globalName: 'access',
});

// The uncovered behaviour is the competition between two external signals:
// country hints must never override a completed probe, including on navigation.
function scenario(t) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const country = Promise.withResolvers();
  const changes = [];
  class Image {
    removeAttribute() {}
  }
  const context = vm.createContext({
    AbortController, Image, Date,
    fetch: () => country.promise,
    window: { setTimeout, clearTimeout },
  });
  vm.runInContext(outputFiles[0].text, context);
  const image = new Image();
  context.Image = function () { return image; };
  const controller = new AbortController();
  context.access.observeGoogleAccess(controller.signal, (value) => changes.push(value));
  t.after(() => controller.abort());
  return { country, changes, image, controller };
}

const drain = () => new Promise(setImmediate);

test('outside China is provisional until the probe times out', async (t) => {
  const s = scenario(t);
  s.country.resolve(new Response('loc=US\n'));
  await drain();
  assert.deepEqual(s.changes, [true]);
  t.mock.timers.tick(3500);
  assert.deepEqual(s.changes, [true, false]);
});

test('a successful Google connection overrides a China hint', async (t) => {
  const s = scenario(t);
  s.country.resolve(new Response('loc=CN\n'));
  await drain();
  s.image.onload();
  assert.deepEqual(s.changes, [true]);
});

test('an image error keeps the country hint until the deadline', async (t) => {
  const s = scenario(t);
  s.image.onerror();
  s.country.resolve(new Response('loc=US\n'));
  await drain();
  assert.deepEqual(s.changes, [true]);
  t.mock.timers.tick(3500);
  assert.deepEqual(s.changes, [true, false]);
});

test('a late country response cannot override a timed-out probe', async (t) => {
  const s = scenario(t);
  t.mock.timers.tick(3500);
  s.country.resolve(new Response('loc=US\n'));
  await drain();
  assert.deepEqual(s.changes, []);
});

test('a late China response cannot override a successful probe', async (t) => {
  const s = scenario(t);
  s.image.onload();
  s.country.resolve(new Response('loc=CN\n'));
  await drain();
  assert.deepEqual(s.changes, [true]);
});

test('navigation cancels pending results and the timeout correction', async (t) => {
  const s = scenario(t);
  s.controller.abort();
  s.country.resolve(new Response('loc=US\n'));
  t.mock.timers.tick(3500);
  await drain();
  assert.deepEqual(s.changes, []);
  assert.equal(s.image.onload, null);
  assert.equal(s.image.onerror, null);
});
