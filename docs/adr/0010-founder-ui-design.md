# ADR-0010: Adopt the founder's "Lakshved UI" design (H3 Bold)

- Status: Accepted
- Date: 2026-12-28
- Supersedes: ADR-0004
- Partly superseded by: ADR-0014 (Terracotta replaces Tangerine; continuous top bar and white collapsible sidebar replace the graphite sidebar and orange bar)
- Source: `docs/design/Lakshved-UI.pdf` (13 pages: brand, palette, fonts, 9 screens)

## Context

The founder supplied a full UI design. It replaces the interim cream/sage palette and fonts from ADR-0004.

## Decision

- **Brand:** display name **Lakshved**; logo = tangerine V ("vedh", to pierce) aimed at a graphite dot. Repo/package name stays `lakshaved`.
- **Palette:** Graphite, Tangerine, Peach, Soft peach, Ground, Panel, Green, Amber, Deep orange, Grey. Implemented as semantic tokens in `src/app/globals.css`; rules in `docs/design/design-system.md`.
- **Fonts:** Outfit (headings), Figtree (text), JetBrains Mono (code).
- **Layout:** graphite sidebar nav, tangerine top bar (search, streak, level, avatar), white cards on grey ground, grey panels for plans/tasks.
- **Semantics:** green = correct/cleared/ready; **amber = wrong, never red**; peach = level chip and highlighted (secondary-emphasis) action; graphite = main buttons.
- **Product rules from the design:** stages are Beginner / Middle / Advanced; a stage clears at **80% on two different papers**; explanation shown right after each answer; XP, levels, streaks and badges.

### Changes made for accessibility and eye comfort (Claude's additions)

1. **Text on tints:** amber text on soft peach is 3.96:1 and green on mint is 4.41:1, both under AA. Text uses `wrong-ink` #9A5000 (5.1:1) and `success-ink` #086447 (5.9:1); the original swatches stay for fills and borders.
2. **Never white text on tangerine** (3.0:1). Graphite on tangerine is 5.8:1.
3. **Dark mode (not in the PDF, but required):** derived from Graphite. The top bar becomes graphite with a 2 px tangerine underline, because a full-width saturated band is glaring in a dark room. Main buttons invert to light-on-dark.
4. **Reading comfort:** body 17 px, line-height 1.6; long text (notes, explanations) uses `.prose-reading` (18 px, 1.75, ≤ 68ch).

## Consequences

ADR-0004's palette and font rules no longer apply. Off-palette requests are declined with token alternatives (e.g. "red for wrong answers" → amber `wrong`, per the design).
