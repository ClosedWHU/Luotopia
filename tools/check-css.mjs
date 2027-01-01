#!/usr/bin/env node
/**
 * Static CSS gate for Luotopia Homepage:
 * 1. Every `var(--lt-*)` reference in `src/` and consumed WebKit marketing
 *    components must resolve to a custom property declared in the marketing
 *    sheets of `@closedwhu/luotopia-tokens` or locally in `src/`.
 * 2. Paired vendor-prefixed properties (`-webkit-backdrop-filter`,
 *    `-webkit-mask-image`, `-webkit-background-clip`) must precede their
 *    unprefixed standard counterparts, and `backdrop-filter` must always pair
 *    with `-webkit-backdrop-filter`.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = path.join(ROOT, "src");
const TOKENS_DIR = path.join(ROOT, "node_modules", "@closedwhu", "luotopia-tokens", "src");
const WEBKIT_MARKETING_DIR = path.join(ROOT, "node_modules", "@closedwhu", "luotopia-webkit", "marketing");
const WEBKIT_DIST_DIR = path.join(ROOT, "node_modules", "@closedwhu", "luotopia-webkit", "dist");

const errors = [];
function fail(message) {
  errors.push(message);
}

function rel(filePath) {
  return path.relative(ROOT, filePath).split(path.sep).join("/");
}

function walk(dir, exts, skipDirs = new Set(["content", "node_modules", "dist"])) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name)) continue;
      files.push(...walk(full, exts, skipDirs));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      files.push(full);
    }
  }
  return files;
}

function extractCssBlocks(filePath) {
  const source = readFileSync(filePath, "utf8");
  if (filePath.endsWith(".css")) {
    return [{ filePath, lineOffset: 0, css: source }];
  }
  const blocks = [];
  for (const match of source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const lineOffset = source.slice(0, match.index).split("\n").length - 1;
    blocks.push({ filePath, lineOffset, css: match[1] });
  }
  return blocks;
}

if (!existsSync(TOKENS_DIR)) {
  console.error(`✗ Missing ${rel(TOKENS_DIR)} — run npm install first`);
  process.exit(1);
}

// Homepage only loads the marketing token layer, never product*.css.
const tokenCssFiles = readdirSync(TOKENS_DIR)
  .filter((name) => name.endsWith(".css") && !name.startsWith("product"))
  .map((name) => path.join(TOKENS_DIR, name));

const webkitMarketingFiles = walk(WEBKIT_MARKETING_DIR, [".astro", ".css"], new Set());
const srcStyleFiles = walk(SRC_DIR, [".css", ".astro"]);
const srcScriptFiles = [
  ...walk(SRC_DIR, [".ts", ".js", ".mjs", ".astro"]),
  ...walk(WEBKIT_DIST_DIR, [".js"], new Set()).filter((f) => path.basename(f).startsWith("marketing")),
];

const declared = new Set();
const parsedBlocks = [];

function parseAndCollectDeclarations(block, checkUsage) {
  let root;
  try {
    root = postcss.parse(block.css, { from: block.filePath });
  } catch (error) {
    fail(`${rel(block.filePath)}:${block.lineOffset + 1} — CSS parse error: ${error.message}`);
    return;
  }
  root.walkDecls((decl) => {
    if (decl.prop.startsWith("--lt-")) declared.add(decl.prop);
  });
  root.walkAtRules("property", (rule) => {
    const name = rule.params.trim();
    if (name.startsWith("--lt-")) declared.add(name);
  });
  parsedBlocks.push({ ...block, root, checkUsage });
}

for (const file of tokenCssFiles) {
  for (const block of extractCssBlocks(file)) parseAndCollectDeclarations(block, false);
}
for (const file of webkitMarketingFiles) {
  for (const block of extractCssBlocks(file)) parseAndCollectDeclarations(block, false);
}
for (const file of srcStyleFiles) {
  for (const block of extractCssBlocks(file)) parseAndCollectDeclarations(block, true);
}

if (declared.size === 0) {
  fail(`${rel(TOKENS_DIR)}: found 0 --lt-* token declarations`);
}

// Collect runtime custom property writes (`setProperty("--lt-...", ...)`) and
// inline `style="... --lt-foo: ..."` template strings in scripts.
for (const file of srcScriptFiles) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/\.setProperty\(\s*["'](--lt-[a-zA-Z0-9_-]+)["']/g)) {
    declared.add(match[1]);
  }
  for (const styleAttr of source.matchAll(/\bstyle\s*=\s*["'`]([^"'`]+)["'`]/g)) {
    for (const prop of styleAttr[1].matchAll(/(--lt-[a-zA-Z0-9_-]+)\s*:/g)) {
      declared.add(prop[1]);
    }
  }
}

const inlineVarRefs = [];
for (const file of [...srcStyleFiles, ...webkitMarketingFiles].filter((f) => f.endsWith(".astro"))) {
  const source = readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  // Strip <style> and <script> blocks so only template markup attributes remain.
  const markup = source
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (m) => "\n".repeat(m.split("\n").length - 1))
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => "\n".repeat(m.split("\n").length - 1));
  const lines = markup.split("\n");
  lines.forEach((line, index) => {
    if (!/\bstyle\s*=/.test(line)) return;
    for (const match of line.matchAll(/(--lt-[a-zA-Z0-9_-]+)\s*:/g)) {
      declared.add(match[1]);
    }
    for (const match of line.matchAll(/var\(\s*(--lt-[a-zA-Z0-9_-]+)/g)) {
      inlineVarRefs.push({ filePath: file, line: index + 1, name: match[1] });
    }
  });
}

const PREFIX_PAIRS = [
  ["-webkit-backdrop-filter", "backdrop-filter", true],
  ["-webkit-mask-image", "mask-image", false],
  ["-webkit-background-clip", "background-clip", false],
];

let checkedRefs = 0;

for (const block of parsedBlocks) {
  if (block.checkUsage) {
    block.root.walkDecls((decl) => {
      const line = block.lineOffset + (decl.source?.start?.line ?? 1);
      for (const match of decl.value.matchAll(/var\(\s*(--lt-[a-zA-Z0-9_-]+)/g)) {
        checkedRefs += 1;
        const name = match[1];
        if (!declared.has(name)) {
          fail(`${rel(block.filePath)}:${line} — undefined CSS variable "${name}" in \`${decl.prop}: ${decl.value}\``);
        }
      }
    });
  }

  block.root.walk((node) => {
    if (node.type !== "rule" && node.type !== "atrule") return;
    if (!Array.isArray(node.nodes)) return;
    const decls = node.nodes.filter((child) => child.type === "decl");
    if (decls.length === 0) return;

    for (const [prefixed, standard, requireBoth] of PREFIX_PAIRS) {
      const prefixedIndex = decls.findIndex((d) => d.prop === prefixed);
      const standardIndex = decls.findIndex((d) => d.prop === standard);
      if (requireBoth && (prefixedIndex === -1) !== (standardIndex === -1)) {
        const present = prefixedIndex !== -1 ? decls[prefixedIndex] : decls[standardIndex];
        const line = block.lineOffset + (present.source?.start?.line ?? 1);
        const missing = prefixedIndex === -1 ? prefixed : standard;
        fail(`${rel(block.filePath)}:${line} — "${present.prop}" must be paired with "${missing}"`);
      }
      if (prefixedIndex !== -1 && standardIndex !== -1 && standardIndex < prefixedIndex) {
        const line = block.lineOffset + (decls[standardIndex].source?.start?.line ?? 1);
        fail(`${rel(block.filePath)}:${line} — "${prefixed}" must come before "${standard}"`);
      }
    }
  });
}

for (const ref of inlineVarRefs) {
  checkedRefs += 1;
  if (!declared.has(ref.name)) {
    fail(`${rel(ref.filePath)}:${ref.line} — undefined CSS variable "${ref.name}" in inline style`);
  }
}

if (errors.length > 0) {
  console.error(`\n✗ css check failed with ${errors.length} error(s):\n`);
  for (const error of errors) console.error(`  - ${error}`);
  console.error("");
  process.exit(1);
}

console.log(
  `✓ css ok — ${declared.size} declared --lt-* properties, ${checkedRefs} var(--lt-*) reference(s) & prefix order verified`,
);
