# 0001. Flisk Sans is the one typeface, and it lives here

Date: 2026-12-23. Status: proposed. Not legal advice: a lawyer has not reviewed it.

## Context

Flisk sites use Satoshi, Geist, Inter, Fraunces, Space Grotesk, JetBrains Mono and system fonts, each copied into its own repo. Satoshi's licence does not clearly allow a copy in a public repo (flisk-sh/gel ADR 0022), so flisk.sh still loads it from Fontshare. The owner asked for one font on every site, stored in this repo, that looks like the one in a video they sent.

That font matches XVF, the brand font on spacexsi.com. We found no licence for it, so we do not copy or rename it.

The owner named the details that matter: the ends of the S are cut flat, the t is wide, small letters are tall, and the middle line of the a is horizontal. We added two: the y is straight and the a has no tail. We measured these on more than 600 free fonts. Akt passed every check. Golos Text and Funnel Sans have a hooked y, Google Sans a slanted S, TASA Orbiter a sloping a. Do Hyeon passed too, but it is a Korean display font with one weight.

## Decision

1. **Flisk Sans** is the typeface for headings and text on every Flisk site. JetBrains Mono stays for code.
2. Flisk Sans is Akt with two changes, both made by `fonts/flisk-sans/build.py`: the name, and the weight scale. `font-weight: 400` draws Akt's light 300, because the light cut is the one that looks right. The outlines are Akt's.
3. Fonts are stored in this repo, in `fonts/`. A site carries a copy, because this repo is private and a page should not depend on another host. The copy is made by a GEL org job and checked, never pasted by hand.
4. Flisk Sans stays under the SIL Open Font License 1.1. `OFL.txt` travels with every copy. We say "based on Akt" and do not claim to have drawn it.

## Alternatives

- **XVF, renamed.** Rejected: a new name does not give us a right to the file.
- **Universal Sans, with a custom name.** Very close in looks. Rejected: it costs money, and its licence says others must not be able to get the files, so they cannot be in a public repo.
- **Akt under its own name, at weight 300.** Rejected: every site would have to change every weight in its CSS.

## Consequences

- One variable file covers all weights: about 36 KB for Latin. Cyrillic, Greek and Vietnamese are separate files that load only when a page uses them.
- There is no italic. Browsers slant the letters instead.
- Text looks lighter than before. Small grey text needs a contrast check on each site.
- A change to the outlines, such as a flatter a, is possible later and goes into `build.py`.
