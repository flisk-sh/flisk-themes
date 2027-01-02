The signed-in sites (Partners, Platform, Business, Trends and the rest) are built from [portal-template](https://github.com/flisk-sh/portal-template) with Astryx, not with the parts above. Their theme is [astryx/flisk.ts](../../../astryx/flisk.ts) ([ADR 0007](../../adr/0007-flisk-has-an-astryx-theme.md)): blue actions, Graphite in the dark, pill buttons, Flisk Sans. The pictures are the template with made-up data.

To change the look of the portals, change `astryx/flisk.ts`, run `bun run build` in `astryx/`, copy the four built files into the template's `kit/`, and take the pictures again.
