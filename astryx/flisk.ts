// Flisk's Astryx theme (docs/adr/0007). It starts from Butter and changes what is below. The colours are the design page's
// (docs/design/tokens.json): Meadow in the light, Graphite in the dark. Build: `bun run build`. The portals take the built files.
import { defineTheme } from '@astryxdesign/core/theme';
import { butterTheme } from '@astryxdesign/theme-butter';

/** `accent`: links, the current item, focus. */
const ACCENT: [string, string] = ['#137a52', '#97b2d8'];
/** `action`: the fill of the one primary button. Ink in the light, not green. */
const ACTION = 'light-dark(#10251f, #4e7bbc)';
const INK: [string, string] = ['#10251f', '#ecedee'];
const SOFT: [string, string] = ['#4b6058', '#a4a6ab'];

const SANS = { family: 'Flisk Sans', fallbacks: 'system-ui, -apple-system, "Segoe UI", sans-serif' };

export const fliskTheme = defineTheme({
  name: 'flisk',
  extends: butterTheme,
  // The one typeface (docs/adr/0001). The page links its stylesheet.
  typography: { body: SANS, heading: SANS },
  tokens: {
    '--color-accent': ACCENT,
    '--color-accent-muted': ['#137a521f', '#97b2d833'],
    '--color-on-accent': ['#ffffff', '#04120a'],
    '--color-text-accent': ACCENT,
    '--color-icon-accent': ACCENT,

    // Graphite in the dark, in place of Butter's brown.
    '--color-background-body': ['#f4faf6', '#090a0b'],
    '--color-background-surface': ['#f4faf6', '#111113'],
    '--color-background-card': ['#ffffff', '#17181b'],
    '--color-background-popover': ['#ffffff', '#1d1e22'],
    '--color-background-muted': ['#e6f3eb', '#222327'],
    '--color-background-inverted': INK,
    // An off switch is drawn with this. Butter's dark one is cream, which reads as on.
    '--color-background-gray': ['#d8e7de', '#3a3b40'],
    '--color-text-gray': ['#4a4732', '#dcdde0'],
    '--color-icon-gray': ['#4a4732', '#dcdde0'],
    '--color-neutral': ['#10251f0f', '#ffffff17'],
    '--color-overlay-hover': ['#10251f0d', '#ffffff0d'],
    '--color-overlay-pressed': ['#10251f1a', '#ffffff1a'],
    '--color-text-primary': INK,
    '--color-text-secondary': SOFT,
    '--color-icon-primary': INK,
    '--color-icon-secondary': SOFT,
    '--color-border': ['#d8e7de', '#ffffff17'],
    '--color-border-emphasized': ['#bdd4c6', '#ffffff3d'],
    '--color-border-control': ['#6b8379', '#ffffff8c'],

    // Rounder, as on flisk.si: pill buttons and large cards.
    '--radius-element': '0.75rem',
    '--radius-container': '1.75rem',
  },
  components: {
    // Butter's wide buttons with a thick line push the words of a menu out of one line.
    button: {
      base: { borderRadius: 'var(--radius-full)', paddingInline: 'var(--spacing-3)' },
      'variant:primary': { backgroundColor: ACTION, color: '#ffffff' },
      // A quiet tint, not Butter's blue outline.
      'variant:secondary': {
        borderWidth: '1px',
        paddingInline: 'calc(var(--spacing-3) - 1px)',
        borderColor: 'transparent',
        backgroundColor: 'light-dark(#e6f3eb, #151619)',
        color: 'light-dark(#10251f, #ecedee)',
      },
    },
    // Butter's empty part of a bar is brown in the dark.
    'progress-bar-track': { base: { backgroundColor: 'light-dark(#d8e7de, #2b2c31)' } },
    // Butter fills a whole banner with a loud colour. A quiet tint says the same.
    banner: {
      'status:info': { '--color-info-muted': 'light-dark(#e6edff, #16213f)', '--color-on-info-muted': 'light-dark(#10275e, #c9d8ff)' },
      'status:success': { '--color-success-muted': 'light-dark(#e3f3e4, #12291a)', '--color-on-success-muted': 'light-dark(#14421d, #bfe8c5)' },
      'status:warning': { '--color-warning-muted': 'light-dark(#fdf2c4, #2f2708)', '--color-on-warning-muted': 'light-dark(#4d3d00, #f6e39a)' },
      'status:error': { '--color-error-muted': 'light-dark(#fde5e3, #35120f)', '--color-on-error-muted': 'light-dark(#6d1a12, #ffc4bd)' },
    },
  },
});
