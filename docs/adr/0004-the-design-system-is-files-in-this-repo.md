# 0004. The design system is files in this repo, shown as a page on Flisk Pages

Date: 2026-12-24. Status: accepted. The owner asked for it on 2026-12-24.

## In short

The colours, type, components, icons and rules are in `docs/design/`. Anyone can read them on GitHub, change them with a pull request, and see them at https://pages.flisk.si/@flisk-sh/design/.

## Context

The first design system of Flisk was made in a private Claude artifact. That had two problems on its first day:

- **Contributors could not see it.** A private page helps one person.
- **It was already old.** It was made from a checkout of chat that was 575 pull requests behind, and it took four marks in the retired icon style.

## Decision

1. **The files here are the design system.** Everything else, the page and any Claude artifact, is made from them.
2. **Icons are not kept by hand.** flisk-emoji delivers them into `docs/design/icons/` like to any product.
3. **A pull request changes it.** The same review and checks as code.
4. **Flisk Pages shows it.** `.github/workflows/flisk-pages.yml` builds one static page and publishes it on every merge. The job proves which repository it is, so there is no key.
5. **Agents start here.** `AGENTS.md` sends them to `docs/design/README.md`, not to a product's code.

## Considered options

- **Flisk Ship.** Ship starts a computer for each app, and stops it after 30 minutes. That is right for an app with a server. This page has none, and would only add a wait and a cost.
- **GitHub Pages of this repository.** Works too. Flisk Pages is our own product for exactly this, and using it shows us where it is weak.
- **A new site, design.flisk.si.** One more Worker or Pages site and DNS record to look after. It can come later as a redirect.
- **An npm package.** Most of our sites have no build step. A site can take `tokens.json` or `bundle.css` as a file.
- **Keep the artifact as the source.** Good for looking and commenting. Not for review, history or automatic icons.

## Consequences

Good: one place that contributors, agents and products share, and it cannot show an old icon for longer than one delivery.

Bad: the look of a product still changes only when that product takes the values. Nothing here forces it.

A static page for a project is a need others have too. What the Flisk Platform could do with it is in flisk-sh/platform ADR 0012 and 0013.
