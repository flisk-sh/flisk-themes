# 0002. Two families: Flisk Sans for text, JetBrains Mono for code

Date: 2026-12-23. Status: accepted. The owner asked for this record on 2026-12-23. It adds to [ADR 0001](0001-flisk-sans-is-the-one-typeface.md) and changes none of it.

## Context

The owner asked for Flisk Sans everywhere. ADR 0001 names one typeface and says "JetBrains Mono stays for code". It does not say what happens to the logo wordmark, to Chinese text, to the shared top bar, or to text that is part of a picture. An audit of flisk.sh had found more than ten families on the screen.

## Decision

A Flisk site has two text families and no third one:

1. **Flisk Sans** for text and headings.
2. **JetBrains Mono** for code and terminal output.

And:

3. The **logo wordmark stays in JetBrains Mono**. It is the logo, not a third family.
4. **Chinese falls back** to the reader's system font (PingFang on a Mac), because Flisk Sans has no Chinese letters.
5. The **shared top bar and footer** (`assets/bar.js` in flisk-sh/flisk.si) follow the same rule.
6. A system font may appear in a `font-family` list **after** one of the two, as the fallback. It is never first.
7. An **icon font** (`bootstrap-icons`) is not a text family.
8. **Pictures** are outside the rule: app screenshots, third-party badges and share images keep the letters drawn into them. Redrawing one needs the owner's yes.

## How it is checked

flisk-sh/website has `scripts/fonts.test.mjs`, which fails when a page, stylesheet or script there names another family first. Other sites have no such test from this decision.
