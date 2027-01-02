# Flisk design system

See it: **https://pages.flisk.si/@flisk-sh/design/**. Change it here, with a pull request; the page follows each merge ([ADR 0004](../adr/0004-the-design-system-is-files-in-this-repo.md)).

| File | What is in it |
|---|---|
| [tokens.json](tokens.json) | Colours for both themes, type, spacing, corners, shadows |
| [components/](components) | One folder for each part: how to use it, and a preview. `bundle.css` has the styles |
| [portals/](portals) | How the signed-in sites look: their Astryx theme, with pictures |
| [icons/](icons) | Every product icon. Delivered by flisk-sh/flisk-emoji: never edit or add one here |

**Building something for Flisk, by hand or with an agent?** Read this page, take values from `tokens.json`, and take icons from `icons/` or from [flisk-emoji](https://github.com/flisk-sh/flisk-emoji). Do not copy an icon, a colour or a font out of a product: products can be behind.

Flisk makes websites, videos and answers from plain words. "Ask for it. Get a link." Free, no sign-up, open source.

## Voice

- Plain, short words a non-developer reads at once: "Ask for it.", "Paste a link to what you sell."
- Say what happens, not what the technology is. One headline, one sentence, then the thing to use.
- The product is always lowercase `flisk` as the wordmark and "Flisk" in sentences. "Flisk Business" and "Flisk Platform" are written in full.
- Sentence case everywhere. No exclamation marks, no emoji in interface text.
- flisk.si ships in English, Dutch, German and Hindi: leave room for German, the longest.

## Colour

- `page` is soft green paper, `card` white, `ink` a deep green-black. `soft` for secondary text.
- One primary button per view, filled with `action`. In light that is ink, not green.
- `accent` is for focus rings, "go" links and host names.
- The six `cta-*` stops appear only as the `next-cta` ring.
- The hero fades `page` to a mint band and back: linear-gradient(page 20%, #d6ecdf 72%, page).

## Type

- **Flisk Sans** for everything that is read; **JetBrains Mono** for code, terminal output and the `>_` mark. No third family. Chinese falls back to the system font.
- Headlines are weight 450, tracking -0.016em, `text-wrap: balance`. Text is 400. There is no italic.

## Shape and depth

- Buttons, chips and pickers are pills. Cards are large and round: `radius-xl` doors, `radius-ask` Ask box, `radius-lg` tiles.
- Outline cards with `ring` (a shadow), not a border. The one deep shadow is under the Ask box.
- The chat app is tighter: `radius-chat` (4px) on controls and cards.

## Motion

- Ease: cubic-bezier(0.22, 1, 0.36, 1), 0.2 to 0.25s. Tiles lift 3px, arrows move 4px, buttons press to 0.97.
- Everything stops under `prefers-reduced-motion`.

## Access

- Focus: 3px `accent` outline, 3px offset. Touch targets 44px. Inputs at least 16px on phones.
- State is never colour alone.

## Layout

One centred column, at most `content-max`, side padding at least `space-5`. Breakpoints: 900px (two columns become one), 640px (Ask box stacks), 400px and 374px (small phones).

## Icons

- A product icon is an object of colour and glass ([flisk-emoji ADR 2](https://github.com/flisk-sh/flisk-emoji/blob/main/docs/adr/0002-one-icon-style.md)). `flisk-sh/flisk-emoji` is the only source.
- `small/` has no tile, for 40px and less and for the tiles on flisk.si. `apps/` has a white tile, `apps/dark/` a black one.
- Dark squares with a line drawing in them are the retired style. If you see one, it is a bug: add its path to `consumers.json` there.
- The Flisk bolt is the sign of Flisk itself. It does not change.
- Buttons and menus use plain line icons (Heroicons in chat).

## Where the sites still differ

The look of flisk.si is the main one ([ADR 0005](../adr/0005-the-look-of-flisk-si-is-the-main-theme.md)). These are the differences to remove, not options.

| Topic | flisk.si | flisk-themes | chat.flisk.si |
|---|---|---|---|
| Main look | light green | Meadow (this look) since 2026-12-24, Graphite before | Astryx "neutral", plus Ivory, Glow, Focus, Voice, Earth in the server-rendered page |
| Accent | #137a52 | #137a52, #4e7bbc in Graphite | #2f7d4a |
| Controls radius | pill | 4px | 4px (10 to 14px in some looks) |
| Mark | `>_` in the header, a bolt in the browser tab | none | its product icon |

flisk.sh has this look on its English home page; its other pages are still dark, with 4px corners.

Graphite is the dark theme. The dark previews are these components in Graphite colours, not a measured site.

## Not included

The portals' Astryx theme is shown under [portals/](portals), not as parts here. Chat's React screens use `@astryxdesign/core` 0.7.17 with `theme-neutral`; that library's components and tokens are not copied, and neither is the model-facing kit in `src/kit.js`. The shared bar and footer (`bar.js`, `footer.js`) are not rebuilt. Components here are plain HTML and `bundle.css` classes, written from the source CSS.

Fonts are not copied. Link `https://flisk.si/assets/fonts/flisk-sans.css?v=2` (flisk-themes ADR 0001).
