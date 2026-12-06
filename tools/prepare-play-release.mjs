#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractSummary, toPlainText } from './translate-release-notes.mjs';

// Separate editorial budgets, both below Play's 500-character ceiling.
const BUDGETS = { 'zh-CN': 450, 'en-US': 490 };

export function fitPlayNotes(text, language) {
  const budget = BUDGETS[language];
  if (!budget) throw new Error(`Unsupported Play language: ${language}`);
  const plain = toPlainText(extractSummary(text));
  if (!plain) throw new Error(`Missing first prose paragraph for ${language}`);
  if (plain.length <= budget) return plain;
  const graphemes = [...new Intl.Segmenter(language, { granularity: 'grapheme' }).segment(plain)];
  // Cut in proportion to the over-budget length, reserving one unit for ….
  let end = Math.floor(graphemes.length * (budget - 1) / plain.length);
  let result = graphemes.slice(0, end).map((part) => part.segment).join('');
  while (result.length > budget - 1) {
    result = graphemes.slice(0, --end).map((part) => part.segment).join('');
  }
  return `${result.trimEnd()}…`;
}

function main() {
  const [tag, directory] = process.argv.slice(2);
  if (!/^v?\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?\+[1-9]\d*$/.test(tag)) {
    throw new Error('Play release tag must include a positive build number');
  }
  const body = readFileSync(path.join(directory, 'body.md'), 'utf8');
  const translated = JSON.parse(readFileSync(path.join(directory, 'release-notes-i18n.json'), 'utf8'));
  if (translated.tag !== tag || translated.sourceSha256 !== createHash('sha256').update(body).digest('hex')) {
    throw new Error('Release translations do not match the current tag/body; regenerate translations before submitting');
  }
  const releaseNotes = [
    { language: 'zh-CN', text: fitPlayNotes(body, 'zh-CN') },
    { language: 'en-US', text: fitPlayNotes(translated.locales.en?.body, 'en-US') },
  ];
  writeFileSync(path.join(directory, 'play-release.json'), `${JSON.stringify({ name: tag, releaseNotes }, null, 2)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
