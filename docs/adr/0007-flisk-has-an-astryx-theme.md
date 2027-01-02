# 7. Flisk has an Astryx theme of its own, started from Butter

Date: 2026-12-29. Status: accepted.

## Context

The portals (Partners, Platform, Business and others) are made of [Astryx](https://astryx.atmeta.com) and wore its Neutral theme. The owner found them dull, picked Butter from four pictures, and asked for a theme of Flisk's own that starts from Butter, is improved, and can be used across all.

## Decision

`astryx/flisk.ts` is that theme. It extends Butter and changes: the design page's colours (green paper, ink buttons, a green accent; since 2027-01-02, the owner's choice over Butter's blue), Graphite surfaces in the dark in place of Butter's brown, pill buttons, larger card corners, and quiet banner tints. The typeface stays Flisk Sans (ADR 1).

`cd astryx && bun install && bun run build` writes `flisk.css` and `flisk.js`. flisk-sh/portal-template keeps a copy in `kit/`, which reaches every portal.

## Consequences

This is for the Astryx portals. flisk.si and the plain HTML pages keep the look of ADR 5. Partners is the first portal to wear it.
