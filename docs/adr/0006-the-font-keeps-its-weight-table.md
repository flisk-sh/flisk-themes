# 0006. The font keeps its weight table, so Safari draws the weight a page asks for

Date: 2026-12-24. Status: accepted. The owner asked for it on 2026-12-24: the letters on a phone were too thin to read. It repairs how [ADR 0001](0001-flisk-sans-is-the-one-typeface.md) was built, not what it decided.

## Context

On an iPhone all text in Flisk Sans was hairline thin, buttons and bold words too. On a computer with Chrome the same page was readable, so it looked like a matter of taste: "400 draws the light cut".

It was a fault in our file. `build.py` moves the weight scale, and it deleted the table `STAT`, because the names in it no longer fit. WebKit takes a variable font without `STAT` for Apple's older format, in which a normal weight is about 1.0 and not 400. So it asked our font for a weight near 1, and the font answered with its thinnest drawing, for every `font-weight` from 100 to 900. Every browser on an iPhone is WebKit, and so is Safari on a Mac.

![Left: an iPhone before. Middle: the repaired file. Right: the repaired file with a minimum of 500.](images/0006-iphone-weights.png)

We drew the old and the new file in WebKit on a Mac. In the old one 100 and 900 look the same. In the new one each weight is heavier than the one before.

## Decision

1. **Flisk Sans has a `STAT` table**, written by `build.py` with the names of our own scale.
2. **The weights of ADR 0001 stay**: text 400, headlines 450.
3. **A phone gets no weights of its own.** With the repaired file, text at 400 reads well at 13 and 16 pixels.
4. **`fonts/flisk-sans/weights.test.mjs` fails when a variable font here has no `STAT`.**
5. **A font change is looked at in WebKit, not only in Chrome**, before the stylesheet moves to it.

## Considered options

- **A minimum of 500 on narrow screens**, set in the shared stylesheet. It works in Chrome, and it was the first idea. Rejected: it hides the fault on phones only, Safari on a Mac stays thin, and bold words stay as thin as the rest.
- **Set `font-variation-settings` on every site.** Rejected: about fifty sites, and it turns off the normal way to ask for a weight.
- **Go back to the system font on phones.** Rejected: the letters were never the problem.

## Consequences

- Every Flisk site changes on iPhones and in Safari at once, when flisk.si points its stylesheet at the new files. Bold words and buttons are heavier there than people have seen since 2026-12-23. In Chrome nothing changes.
- A repo that keeps its own copy of the files has to take them again.
- The reason inside WebKit is our reading of its behaviour; what we checked is the result, with and without the table.
