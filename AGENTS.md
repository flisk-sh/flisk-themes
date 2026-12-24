# flisk-themes

The look of every Flisk site. Read [docs/design/README.md](docs/design/README.md) before you design or restyle anything for Flisk.

- Values: `docs/design/tokens.json`. Styles: `docs/design/components/bundle.css`.
- Icons: `docs/design/icons/` is delivered by flisk-sh/flisk-emoji. Never add or edit one here, and never copy an icon out of a product: products can be behind.
- `themes.css` is generated from `themes.json` by `node build.mjs`.
- See the page you changed: `node docs/design/build.mjs /tmp/design`, then open `/tmp/design/index.html`.
- Why: `docs/adr/`.
