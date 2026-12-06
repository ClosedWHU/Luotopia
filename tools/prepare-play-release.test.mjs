import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fitPlayNotes } from './prepare-play-release.mjs';

// Existing translation checks do not exercise the Play submission files or
// distinct language budgets, including astral characters at the cut boundary.
test('CLI prepares two current first paragraphs for an RC Play submission', (t) => {
  const directory = mkdtempSync(path.join(tmpdir(), 'play-notes-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const body = '## 更新\n\n新增 **课表** 功能。\n\n第二段不发布。\n';
  writeFileSync(path.join(directory, 'body.md'), body);
  writeFileSync(path.join(directory, 'release-notes-i18n.json'), JSON.stringify({
    tag: 'v2.0.0-rc.1+22', sourceSha256: createHash('sha256').update(body).digest('hex'),
    locales: { en: { body: '## Updates\n\nAdded **timetables**.\n\nDo not publish this paragraph.' } },
  }));
  execFileSync(process.execPath, ['tools/prepare-play-release.mjs', 'v2.0.0-rc.1+22', directory]);
  assert.deepEqual(JSON.parse(readFileSync(path.join(directory, 'play-release.json'), 'utf8')), {
    name: 'v2.0.0-rc.1+22', releaseNotes: [
      { language: 'zh-CN', text: '新增 课表 功能。' },
      { language: 'en-US', text: 'Added timetables.' },
    ],
  });
});

test('Chinese and English over-budget prose reserves space for an ellipsis', () => {
  assert.equal(fitPlayNotes('更'.repeat(600), 'zh-CN'), '更'.repeat(449) + '…');
  assert.equal(fitPlayNotes('a'.repeat(600), 'en-US'), 'a'.repeat(489) + '…');
  assert.equal(fitPlayNotes('😀'.repeat(300), 'en-US'), '😀'.repeat(244) + '…');
});

test('missing English prose blocks submission instead of publishing Chinese as English', () => {
  assert.throws(() => fitPlayNotes(undefined, 'en-US'), /Missing first prose paragraph/);
});

test('CLI rejects translations left over from an earlier release body', (t) => {
  const directory = mkdtempSync(path.join(tmpdir(), 'play-notes-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  writeFileSync(path.join(directory, 'body.md'), '当前的更新说明。');
  writeFileSync(path.join(directory, 'release-notes-i18n.json'), JSON.stringify({
    tag: 'v1.5.0+21', sourceSha256: createHash('sha256').update('旧说明。').digest('hex'),
    locales: { en: { body: 'Old release notes.' } },
  }));
  assert.throws(() => execFileSync(process.execPath,
    ['tools/prepare-play-release.mjs', 'v1.5.0+21', directory], { stdio: 'pipe' }),
  /Release translations do not match/);
});
