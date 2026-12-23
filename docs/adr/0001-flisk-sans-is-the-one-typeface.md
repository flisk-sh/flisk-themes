# 0001. Flisk Sans is the one typeface, and it lives here

Date: 2026-12-23. Status: accepted by the owner on 2026-12-23. Not legal advice: a lawyer has not reviewed it.

## Context

Flisk sites use Satoshi, Geist, Inter, Fraunces, Space Grotesk, JetBrains Mono and system fonts, each copied into its own repo. Satoshi's licence does not clearly allow a copy in a public repo (flisk-sh/gel ADR 0022), so flisk.sh still loads it from Fontshare. The owner asked for one font on every site, stored in this repo, that looks like the one in a video they sent.

That font matches XVF, the brand font on spacexsi.com. We found no licence for it, so we do not copy or rename it.

The owner named the details that matter: the ends of the S are cut flat, the t is wide, small letters are tall, and the middle line of the a is horizontal. We added two: the y is straight and the a has no tail. We measured these on more than 600 free fonts. Akt passed every check. Golos Text and Funnel Sans have a hooked y, Google Sans a slanted S, TASA Orbiter a sloping a. Do Hyeon passed too, but it is a Korean display font with one weight.

## Decision

1. **Flisk Sans** is the typeface for headings and text on every Flisk site. JetBrains Mono stays for code.
2. Flisk Sans is Akt with two changes, both made by `fonts/flisk-sans/build.py`: the name, and the weight scale. `font-weight: 400` draws Akt's light 300, because the light cut is the one that looks right. The outlines are Akt's.
3. Headlines use `font-weight: 450` and `letter-spacing: -0.016em`. Text stays at 400 with normal spacing. Measured on the owner's "Software Factories" screenshot, the strokes are 13.6% of the capital height; Flisk Sans draws 11.9% at 400, 13.2% at 450 and 15.1% at 500. Buttons and labels keep the weight they have.
4. Fonts are stored in this repo, in `fonts/`, and **nobody copies them**. This repo is public since 2026-12-23. One stylesheet, `https://flisk.si/assets/fonts/flisk-sans.css` (flisk-sh/flisk.si), holds the six `@font-face` rules of `fonts/flisk-sans/flisk-sans.css`, each `src` set to `https://raw.githubusercontent.com/flisk-sh/flisk-themes/<full commit sha>/fonts/flisk-sans/<file>.woff2`, so a font changes only when that stylesheet moves to a new commit. A site links the stylesheet (`?v=` bumped when it changes), allows `style-src https://flisk.si` and `font-src https://raw.githubusercontent.com`, and loads no JavaScript for it. **Cost, accepted by the owner on 2026-12-23: the visitor's browser fetches the font files from GitHub, so GitHub receives each visitor's IP address.** Every site's privacy page says so. raw.githubusercontent.com serves the files with `Access-Control-Allow-Origin: *`; it serves the stylesheet itself as `text/plain` with `nosniff`, which browsers refuse, so the stylesheet is hosted on flisk.si.
5. Flisk Sans stays under the SIL Open Font License 1.1. `OFL.txt` travels with every copy. We say "based on Akt" and do not claim to have drawn it.

## Alternatives

- **XVF, renamed.** Rejected: a new name does not give us a right to the file.
- **Universal Sans, with a custom name.** Very close in looks. Rejected: it costs money, and its licence says others must not be able to get the files, so they cannot be in a public repo.
- **Akt under its own name, at weight 300.** Rejected: every site would have to change every weight in its CSS.

## Consequences

- A site depends on GitHub being up and on flisk.si for the stylesheet. If either fails the page shows the system font; nothing else breaks.
- Visitors' IP addresses go to GitHub for every first load of the font (cached afterwards by the browser).
- Earlier text of this decision said a GEL job would copy the files into each site, checked by a manifest. The owner dropped that the same day: copies drift, and a copy job needs its own guard.
- One variable file covers all weights: about 36 KB for Latin. Cyrillic, Greek and Vietnamese are separate files that load only when a page uses them.
- There is no italic. Browsers slant the letters instead.
- Text looks lighter than before. Small grey text needs a contrast check on each site.
- Two shapes still differ from the video: our o is narrower, and the middle line of our a curves a little. The licence allows us to redraw them. That is version 2, and it goes through `build.py`.
