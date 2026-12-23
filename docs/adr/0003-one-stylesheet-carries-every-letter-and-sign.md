# 0003. One stylesheet carries every letter and sign

Date: 2026-12-23. Status: accepted. The owner asked for it on 2026-12-23. It changes how [ADR 0001](0001-flisk-sans-is-the-one-typeface.md) and [ADR 0002](0002-jetbrains-mono-is-the-second-family.md) are delivered, not which family draws what.

## Context

A site imported Flisk Sans from the shared stylesheet and kept its own copy of JetBrains Mono. Those copies were Google Fonts language subsets (version 2.211), and Google's full file of that version has no ✓ ✗ ○. Signs that neither family had, or that a subset had cut off, were drawn by whatever font the reader's computer picked.

## Decision

1. **A site imports one stylesheet** (`https://flisk.si/assets/fonts/flisk-sans.css`) and gets text, code and signs. It keeps no font files of its own.
2. **Flisk Sans comes first.** It draws all text and headings.
3. **We use JetBrains Mono, beneath Flisk Sans.** It draws code and terminal output, and the signs Flisk Sans lacks (⌘, box lines). Why theirs: code needs letters of equal width, which Flisk Sans does not have; drawing our own is a large job; its licence (SIL OFL 1.1) lets us serve it. We take **JetBrains' own release**, 2.304, which has ✓ ✗ ○.
4. **Signs that neither has** come from Noto, one sign each, same licence: ℹ (Noto Sans Mono), ⌕ (Noto Sans Symbols), ↺ (Noto Sans Math), ✔ (Noto Sans Symbols 2).
5. **Outside the rule:** emoji (colour pictures, drawn by the reader's system), Chinese and other scripts no file here has, and letters inside pictures.

## How it is built

`fonts/flisk-sans/build.py`, then `fonts/flisk-sans/build_code.py`, from sources with fixed checksums. They write the files and `flisk-sans.css`. Where two faces name the same character, the later one wins.

## Consequences

- The code font now comes from GitHub too, so it falls under the cost accepted in ADR 0001: GitHub receives the reader's IP address. A site's privacy page must not say it serves JetBrains Mono itself.
- A file loads only when a page shows a character from it. A page with code loads about 40 KB for code, and 23 KB more if it has arrows or box lines.
- flisk.sh moves first. Other sites still keep their own JetBrains Mono until each drops it.
- A new sign that no file has will again be drawn by the system. Nothing checks this automatically across sites.
