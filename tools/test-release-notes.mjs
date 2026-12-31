import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'esbuild';

const bundle = await build({
  entryPoints: ['src/scripts/release-notes.ts'], bundle: true, format: 'esm', write: false,
});
const { formatReleaseNotes } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);

test('release commands retain whitespace and literal Markdown between prose sections', () => {
  const notes = [
    '- Before', '```sh', '# comment', '  echo `date`  ', '', '- **literal**',
    '<span>&</span>', '```', 'Use `search` next.',
  ].join('\r\n');
  const html = formatReleaseNotes(notes, 'Empty');
  assert.match(html, /<\/ul><pre[^>]*><code># comment\n  echo `date`  \n\n- \*\*literal\*\*\n&lt;span&gt;&amp;&lt;\/span&gt;\n<\/code><\/pre><p[^>]*>Use <code[^>]*>search<\/code> next\./);
});

test('only a matching fence of sufficient length closes a block', () => {
  const notes = ['> Quote', '  ````md', '  ```', '  ~~~', '  `````', '~~~', 'unclosed'].join('\n');
  const html = formatReleaseNotes(notes, 'Empty');
  assert.match(html, /<\/blockquote><pre[^>]*><code>```\n~~~\n<\/code><\/pre><pre[^>]*><code>unclosed<\/code><\/pre>$/);
});
