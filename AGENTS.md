# AGENTS.md

<!-- gel:principles:start -->
## Flisk principles

These hold for every Flisk repository. This repository's own documents win where they differ.

- Before you change what a person sees, or decide what to build: [product principles](https://github.com/flisk-sh/.github/blob/main/docs/PRODUCT.md) and [design principles](https://github.com/flisk-sh/.github/blob/main/docs/DESIGN.md).
- Before you add or judge a security measure: the [threat model](https://github.com/flisk-sh/.github/blob/main/docs/SECURITY.md). It says what we accept, too.
- Before you open a pull request: run `/code-review` on the change and check the result in the running product ([why](https://github.com/flisk-sh/.github/blob/main/docs/adr/0009-claude-reviews-and-the-merge-job-approves.md)).

GEL writes this block. Change it in flisk-sh/gel, `lib/batch/principles.mjs`.
<!-- gel:principles:end -->
 
# flisk-themes

The look of every Flisk site. Read [docs/design/README.md](docs/design/README.md) before you design or restyle anything for Flisk.

- Values: `docs/design/tokens.json`. Styles: `docs/design/components/bundle.css`.
- Icons: `docs/design/icons/` is delivered by flisk-sh/flisk-emoji. Never add or edit one here, and never copy an icon out of a product: products can be behind.
- `themes.css` is generated from `themes.json` by `node build.mjs`.
- See the page you changed: `node docs/design/build.mjs /tmp/design`, then open `/tmp/design/index.html`.
- Why: `docs/adr/`.
 
