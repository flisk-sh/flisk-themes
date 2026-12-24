# 0005. The look of flisk.si is the main theme

Date: 2026-12-24. Status: accepted by the owner on 2026-12-24. Replaces the choice of Graphite on 2026-11-14.

## Context

On 2026-11-14 Graphite, a dark theme with a blue accent, won on the picker board. No site took it. Since then flisk.si, control.flisk.si and the English home page of flisk.sh were built in another look: soft green paper, green-black ink, one green, pill buttons. So the decided theme and the visible one were different, and new work could follow either.

## Decision

1. **Meadow, the look of flisk.si, is the main theme.** It is `meadow` in `themes.json` and `:root` in `themes.css`.
2. **Graphite is the dark theme.**
3. **New work follows it now.** Existing sites move one at a time, each with its own pull request.

## Considered options

- **Keep Graphite and restyle the three sites.** Rejected by the owner.
- **A dark version made from the greens of Meadow.** It would fit better than Graphite, whose accent is blue. It does not exist yet and needs its own design; until then Graphite is what we have.

## Consequences

Good: the theme that is written down is the one people see.

Bad: flisk.sh outside its home page, chat, and the older tools look different until they move. In flisk.sh this also means that its rule "4px corners, no pills" (`DESIGN.md`) has to change with it.
