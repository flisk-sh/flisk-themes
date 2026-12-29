// Flisk's Astryx theme (docs/adr/0007). It starts from Butter and changes what is below. The values are Flisk's own, from
// docs/design/tokens.json: the dark side is Graphite. Build: `bun run build`. The portals take the built files.
import { defineTheme } from '@astryxdesign/core/theme';
import { butterTheme } from '@astryxdesign/theme-butter';

/** Butter's blue, which stays the action colour in both modes. Butter turns it yellow in the dark. */
const BLUE: [string, string] = ['#1f57ff', '#8fb0ff'];
const INK: [string, string] = ['#1b1b17', '#ecedee'];
const SOFT: [string, string] = ['#5f5e55', '#a4a6ab'];

const SANS = { family: 'Flisk Sans', fallbacks: 'system-ui, -apple-system, "Segoe UI", sans-serif' };

export const fliskTheme = defineTheme({
  name: 'flisk',
  extends: butterTheme,
  // The one typeface (docs/adr/0001). The page links its stylesheet.
  typography: { body: SANS, heading: SANS },
  tokens: {
    '--color-accent': BLUE,
    '--color-accent-muted': ['#1f57ff26', '#8fb0ff33'],
    '--color-on-accent': ['#ffffff', '#08102a'],
    '--color-text-accent': BLUE,
    '--color-icon-accent': BLUE,

    // Graphite in the dark, in place of Butter's brown.
    '--color-background-body': ['#f8f8f4', '#090a0b'],
    '--color-background-surface': ['#ffffff', '#111113'],
    '--color-background-card': ['#ffffff', '#17181b'],
    '--color-background-popover': ['#ffffff', '#1d1e22'],
    '--color-background-muted': ['#f2f1ea', '#222327'],
    '--color-background-inverted': ['#1b1b17', '#ecedee'],
    // An off switch is drawn with this. Butter's dark one is cream, which reads as on.
    '--color-background-gray': ['#f0edd4', '#3a3b40'],
    '--color-text-gray': ['#4a4732', '#dcdde0'],
    '--color-icon-gray': ['#4a4732', '#dcdde0'],
    '--color-neutral': ['#1b1b170f', '#ffffff17'],
    '--color-overlay-hover': ['#1b1b170d', '#ffffff0d'],
    '--color-overlay-pressed': ['#1b1b171a', '#ffffff1a'],
    '--color-text-primary': INK,
    '--color-text-secondary': SOFT,
    '--color-icon-primary': INK,
    '--color-icon-secondary': SOFT,
    '--color-border': ['#e4e2d8', '#ffffff17'],
    '--color-border-emphasized': ['#cbc8bb', '#ffffff3d'],
    '--color-border-control': ['#87857a', '#ffffff66'],

    // Rounder, as on flisk.si: pill buttons and large cards.
    '--radius-element': '0.75rem',
    '--radius-container': '1.25rem',
  },
  components: {
    // Butter's wide buttons with a thick line push the words of a menu out of one line.
    button: {
      base: { borderRadius: 'var(--radius-full)', paddingInline: 'var(--spacing-3)' },
      'variant:secondary': { borderWidth: '1px', paddingInline: 'calc(var(--spacing-3) - 1px)' },
    },
    // Butter's empty part of a bar is brown in the dark.
    'progress-bar-track': { base: { backgroundColor: 'light-dark(#e5e3d4, #2b2c31)' } },
    // Butter fills a whole banner with a loud colour. A quiet tint says the same.
    banner: {
      'status:info': { '--color-info-muted': 'light-dark(#e6edff, #16213f)', '--color-on-info-muted': 'light-dark(#10275e, #c9d8ff)' },
      'status:success': { '--color-success-muted': 'light-dark(#e3f3e4, #12291a)', '--color-on-success-muted': 'light-dark(#14421d, #bfe8c5)' },
      'status:warning': { '--color-warning-muted': 'light-dark(#fdf2c4, #2f2708)', '--color-on-warning-muted': 'light-dark(#4d3d00, #f6e39a)' },
      'status:error': { '--color-error-muted': 'light-dark(#fde5e3, #35120f)', '--color-on-error-muted': 'light-dark(#6d1a12, #ffc4bd)' },
    },
  },
});
