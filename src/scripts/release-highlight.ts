import { createHighlighterCore } from "shiki/core";
import { createOnigurumaEngine } from "shiki/engine/oniguruma";
import wasm from "shiki/wasm";
import light from "shiki/themes/github-light.mjs";
import dark from "shiki/themes/github-dark.mjs";
import { commandThemes } from "./command-themes";

const grammars = {
  shellscript: () => import("shiki/langs/shellscript.mjs"),
  powershell: () => import("shiki/langs/powershell.mjs"),
  python: () => import("shiki/langs/python.mjs"),
  json: () => import("shiki/langs/json.mjs"),
};
const ready = createHighlighterCore({ themes: [light, dark], engine: createOnigurumaEngine(wasm) });

export async function highlight(block: HTMLElement, signal: AbortSignal) {
  const lang = block.parentElement?.dataset.language as keyof typeof grammars;
  if (!Object.prototype.hasOwnProperty.call(grammars, lang)) return;
  const highlighter = await ready;
  await highlighter.loadLanguage(grammars[lang]);
  if (signal.aborted || !block.isConnected) return;
  const source = block.textContent ?? "";
  const lines = highlighter.codeToTokensWithThemes(source, { lang, themes: commandThemes });
  const fragment = document.createDocumentFragment();
  for (const [index, line] of lines.entries()) {
    if (index) fragment.append("\n");
    for (const token of line) {
      const span = document.createElement("span");
      span.textContent = token.content;
      for (const theme of ["light", "dark"]) {
        const color = token.variants[theme].color;
        if (color) span.style.setProperty(`--shiki-${theme}`, color);
      }
      fragment.append(span);
    }
  }
  if (fragment.textContent !== source) return;
  block.textContent = "";
  block.append(fragment);
}
