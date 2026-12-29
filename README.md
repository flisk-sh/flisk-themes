# flisk-themes

One place for the look of every Flisk site: flisk.sh and every *.flisk.si product.

**Portals made of Astryx** use the theme in [astryx/](astryx/flisk.ts) ([ADR 0007](docs/adr/0007-flisk-has-an-astryx-theme.md)).

**The design system is in [docs/design/](docs/design/README.md)**: colours, type, spacing, components and icons, with the rules for using them. See it at https://pages.flisk.si/@flisk-sh/design/. The rest of this page is about the themes that were measured to choose it.

The themes here were measured from the live sites on 2026-11-14, not invented. A picker board puts two of them side by side with real screenshots. The winner stays on and meets the next one. When the chain ends, the winner becomes the main theme, and every product moves to it.

## The looks Flisk uses today

| Theme | Sites | Mode | Headings / body | Corners | Main? |
|---|---|---|---|---|---|
| Meadow | flisk.si, control.flisk.si, flisk.sh home | light | Flisk Sans 450 | 16-28px, pill buttons | **the main theme** ([ADR 0005](docs/adr/0005-the-look-of-flisk-si-is-the-main-theme.md)) |
| Hacker | flisk.sh, flisk.sh/docs, Helpdock, flisk.si, Run My Agents, DevEx Roadmap | dark | JetBrains Mono / Satoshi | 0-4px | yes (6 sites) |
| Workshop | Pages, Pages publish, Citable, README Score, README Diagram, Gardener | light | system sans 850 | 10-16px | yes (6 sites) |
| Broadsheet | Inference, Fleet, Host | light | Fraunces 800 / Satoshi, mono labels | 0px | |
| Friendly | Tools, Command Comparer, Comparer template | light | Satoshi 900 | 16px, pill buttons | |
| Calm | Chat (Ivory, Classic and Focus looks), Cilytics checks | light | Geist (Focus: Instrument Serif greeting) | 4-14px | |
| Dreamy | Chat (Soft glow and Voice first looks) | light | Geist | 14px | |
| Futuristic | Create Flisk, Demo animation | dark | Geist | 12px, pill buttons | |
| Familiar | FliskOS, Personal Demos | mixed | -apple-system | 10-14px | |
| Crisp | flisk.sh option c | light | JetBrains Mono / Satoshi | 0-4px | |
| Corporate | flisk.sh option e (your favourite) | dark | JetBrains Mono / Satoshi | 0-4px | |
| After Hours | flisk.sh option f | dark | JetBrains Mono / Satoshi | 0-4px | |
| Fresh | flisk.sh option g | dark | JetBrains Mono / Satoshi | 0-4px | |
| Stealth | flisk.sh option i | dark | JetBrains Mono / Satoshi | 0-4px | |
| Heritage | flisk.sh option k | dark | JetBrains Mono / Satoshi | 0-4px | |
| Arctic | flisk.sh option j | light | JetBrains Mono / Satoshi | 0-4px | |
| Bold | flisk.sh option l (layout) | dark | Satoshi 800 | 10-12px | |
| Storybook | flisk.sh option m (layout) | light | Fraunces | 6-8px | |
| Dashboard | flisk.sh option n (layout) | dark | JetBrains Mono / Satoshi | 4px | |

Looks are named by mood. The ids in `themes.json` and `data-flisk-theme` stay the same (Meadow = `meadow`, Hacker = `terminal-night`, Workshop = `paper-tool`, Broadsheet = `editorial-ruled`, Friendly = `soft-satoshi`, Calm = `ivory`, Dreamy = `cool-glow`, Futuristic = `geist-glass`, Familiar = `system-native`, Crisp = `clean`, Corporate = `graphite`, After Hours = `midnight`, Fresh = `deep-mint`, Stealth = `graphite-green`, Heritage = `forest`, Arctic = `ice`, Bold = `launch`, Storybook = `chapters`, Dashboard = `app-shell`).

flisk.sh redesign options (merged 2026-11-14): a (today) is part of Hacker, d (Soft) part of Friendly, b (Paper) part of Broadsheet, h (Sand) part of Workshop. Your favourites a, d and e are marked on the board. The mocks are local recolours of the live page.

build.flisk.si serves plain text and has no theme. chat.flisk.si has 5 switchable looks (cookie `chat_theme`), each listed on its own.

The "main" themes are the two most common ones. Full values (colours, fonts, shape, layout, signature details) are in [themes.json](themes.json). Screenshots of every site are in [shots/](shots/).

## The typeface

Every site uses **Flisk Sans** for headings and text, and JetBrains Mono for code. Headlines use `font-weight: 450; letter-spacing: -0.016em` ([ADR 0001](docs/adr/0001-flisk-sans-is-the-one-typeface.md)). The fonts in the table above are what the sites used when they were measured.

That stylesheet also carries JetBrains Mono for code and the signs neither family has ([ADR 0003](docs/adr/0003-one-stylesheet-carries-every-letter-and-sign.md)). Flisk Sans is based on [Akt](https://github.com/dimgrenev/akt), under the SIL Open Font License 1.1. The files, the licence and the build script are in [fonts/flisk-sans/](fonts/flisk-sans/). Nothing is copied into a site. Link `<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=1">` (one stylesheet whose `@font-face` rules load each file from this repo on GitHub at a pinned commit), allow `style-src https://flisk.si` and `font-src https://raw.githubusercontent.com` in the site's CSP, and say on the privacy page that the typeface loads from GitHub, which receives the visitor's IP address.

## Files

- `themes.json`: the source of truth. Edit this, never `themes.css`.
- `themes.css`: generated by `bun build.mjs` (or `node build.mjs`). One `[data-flisk-theme="<id>"]` block per theme, plus `:root` for the decided main theme.
- `decisions.json`: the decided main theme (`current`) and a log of every pick.
- `index.html`: the picker board. Open it with any static server (`bunx serve .`).
- `scan/`: the capture script (`scan/capture.mjs`) and the raw measurements per site (`scan/data/`).

## How a decision rolls out

1. Play the board. It ends with a "Copy decision" text.
2. Record it: set `current` in `decisions.json`, add the log entry, run `bun build.mjs`, commit.
3. Each site that uses another look gets its own pull request that loads `themes.css` and sets `data-flisk-theme`, then changes its layout to match the winner's layout notes in `themes.json`.
4. The shared top bar (bar.js on flisk.si) reads the same variables, so it matches on every site.

## Use the theme on a site

Do not copy the fonts into a site: link the one stylesheet described above. Copy only `themes.css` ([ADR 0001](docs/adr/0001-flisk-sans-is-the-one-typeface.md), [ADR 0003](docs/adr/0003-one-stylesheet-carries-every-letter-and-sign.md)).

```html
<link rel="stylesheet" href="/flisk-themes/themes.css">
<html data-flisk-theme="editorial-ruled">
```

```css
body { background: var(--flisk-bg); color: var(--flisk-ink); font-family: var(--flisk-font-body); }
h1 { font-family: var(--flisk-font-heading); font-weight: var(--flisk-heading-weight); }
.button { background: var(--flisk-accent); color: var(--flisk-on-accent); border-radius: var(--flisk-radius-button); }
```

## Re-scan the sites

```bash
cd scan && bun install
# start Chrome with --remote-debugging-port=9333, then:
bun capture.mjs            # every site
bun capture.mjs fleet host # just these
```

## Rollout state

| Site | Uses the `--flisk-*` names? | Notes |
|---|---|---|
| chat.flisk.si | yes, since flisk-sh/chat#107 | Ivory, Soft glow, Focus and Voice first set all 19 names in their own `html[data-theme=...]` blocks in `src/page.js`; Classic keeps its old values. To move to `themes.css`: set `data-flisk-theme` on `<html>` (ivory/classic/focus → `ivory`, glow/voice → `cool-glow`), delete those 4 blocks, and add `themes.css` to the allowlist in `scripts/check-radius.mjs`. |

## Licence

The code and themes are [MIT](LICENSE). The fonts are not: each is under the SIL Open Font License 1.1. See [fonts/flisk-sans/OFL.txt](fonts/flisk-sans/OFL.txt) and [fonts/licenses/](fonts/licenses/).
