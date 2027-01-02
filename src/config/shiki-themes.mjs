// @ts-check
import githubDarkDefault from 'shiki/themes/github-dark-default.mjs';
import githubLightDefault from 'shiki/themes/github-light-default.mjs';

/**
 * WCAG 2.2 AA (>= 4.5:1) calibrated GitHub Primer syntax themes shared across
 * `/docs/` (rehypeShiki), static `<CommandSnippet>` blocks, and dynamic release
 * notes (`release-highlight.ts`), verified against both `.lt-inset` over aurora
 * and opaque code fences in light and dark modes.
 */
export const shikiThemes = {
  light: {
    ...githubLightDefault,
    colorReplacements: {
      '#6e7781': '#57606a', // comment: >= 5.62:1 on Light .lt-inset (6.39:1 on #fff)
      '#cf222e': '#a40e26', // keyword/red: >= 6.92:1 on Light .lt-inset (7.87:1 on #fff)
      '#8250df': '#6639ba', // function/purple: >= 6.46:1 on Light .lt-inset (7.34:1 on #fff)
    },
  },
  dark: {
    ...githubDarkDefault,
    colorReplacements: {
      '#8b949e': '#b1bac4', // comment: >= 5.78:1 on Dark .lt-inset (7.47:1 on #24292e, 9.63:1 on #0d1117)
      '#ff7b72': '#ffa198', // keyword/red: >= 5.84:1 on Dark .lt-inset (7.55:1 on #24292e, 9.74:1 on #0d1117)
    },
  },
};
