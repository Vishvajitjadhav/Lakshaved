# Design system — Lakshved UI

Source design: [Lakshved-UI.pdf](Lakshved-UI.pdf) (ADR-0010), with Terracotta and the continuous shell from ADR-0014. Tokens: `src/app/globals.css`.
**Use semantic tokens only** (`bg-surface`, `text-muted`, `bg-brand`…). Never raw hex, never Tailwind palette colours (`bg-red-500`).

## Feel

Calm and grown-up: white chrome, grey work area, graphite text and buttons, one Terracotta accent.
Engineers read here for hours, so readable text and low glare come before decoration.

## Colour tokens (ADR-0014)

| Token                                        | Light                         | Dark                        | Use                                                                      |
| -------------------------------------------- | ----------------------------- | --------------------------- | ------------------------------------------------------------------------ |
| `ground`                                     | #F3F3F5                       | #0F1012                     | Grey work area                                                           |
| `surface`                                    | #FFFFFF                       | #1B1C20                     | Cards                                                                    |
| `panel`                                      | #E9E9ED                       | #24252A                     | Task and plan panels, bar tracks                                         |
| `chrome`                                     | #FFFFFF                       | #16171A                     | Top bar and sidebar                                                      |
| `ink`                                        | #1B1C20                       | #ECECEE                     | Text (graphite)                                                          |
| `muted`                                      | #5F6067                       | #A1A2AA                     | Secondary text (≥ 5:1)                                                   |
| `border`                                     | #E4E4E9                       | #2A2B31                     | Hairlines                                                                |
| `primary` / `primary-ink`                    | #1B1C20 / #FFF                | #ECECEE / #1B1C20           | Main buttons                                                             |
| `brand` / `brand-ink`                        | **Terracotta #C4532E** / #FFF | #D37E62 / #1B1C20           | The accent: active menu icon, progress, today, logo V                    |
| `brand-soft`                                 | #F7E7E2                       | #3A2620                     | Active menu item, level chip, highlighted action. **Graphite text only** |
| `link`                                       | #A8492A                       | #E08A6C                     | Text links                                                               |
| `inverse` / `inverse-ink` / `inverse-accent` | #1B1C20 / #FFF / #E08A6C      | #24252A / #ECECEE / #E08A6C | Graphite panels in both themes (sign-in side, banners)                   |
| `hint`                                       | #FFE8DB                       | #2E2420                     | Hints, wrong-answer explanation panel                                    |
| `success` / `success-ink` / `success-soft`   | #0B7A55 / #086447 / #D3F0E3   | #4CC79A / same / #173A2E    | Correct, cleared, ready                                                  |
| `wrong` / `wrong-ink`                        | #B25E00 / #9A5000             | #E8A34A                     | Wrong answers. **Never red**                                             |
| `neutral-bar`                                | #5F6067                       | #8B8C94                     | "Getting there" readiness bars                                           |

Rules

- **Orange is an accent, never an area.** No orange bars, panels or full buttons except a rare emphasis.
- One graphite primary button per card; secondary = `outline`; emphasis-but-not-main = `highlight` (soft Terracotta).
- Status colours carry meaning only, always with text: green = correct/cleared, amber = wrong, Terracotta = in progress / needs work.
- Readiness bars: ≥ 60% green, 45–59% grey, < 45% Terracotta (`readinessTone`).
- Text on a tint uses `ink` or an `-ink` variant to stay ≥ 4.5:1.

## Typography

| Role                          | Font                      | Size                     | Weight  |
| ----------------------------- | ------------------------- | ------------------------ | ------- |
| Page title                    | Outfit                    | 36 → 44 px               | 600     |
| Card title                    | Outfit                    | 24–28 px                 | 600     |
| List item / task title        | Outfit or Figtree         | 18–20 px                 | 600     |
| Body                          | Figtree                   | 17 px, line-height 1.6   | 400     |
| Reading (notes, explanations) | Figtree, `.prose-reading` | 18 px, 1.75, ≤ 68ch      | 400     |
| Meta, chips                   | Figtree                   | 14 px, never below 12 px | 500–600 |
| Code                          | JetBrains Mono            | 15 px, on graphite block | 400     |

## Layout

- Shell (ADR-0014): continuous white top bar 64 px across the full width, logo at its left above the sidebar; white sidebar 240 px, collapsible to 76 px icons (`collapsed:` variant, saved per browser); drawer below `lg`; grey work area; content max 1440 px, padding `px-4 md:px-8`.
- Cards: `rounded-card` (20 px), `p-6 md:p-7`, white on ground; panels use `tone="panel"`.
- Grid gaps `gap-6`; lists inside cards use hairline dividers (`divide-border`).
- Controls 44–48 px tall (`h-11`/`h-12`), radius 12 px.
- Check every screen at 390 px, 1440 px and ≥ 1920 px, in light and dark.

## Components (`src/components/ui`)

| Component                                                                                                                                                 | Variants                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `Button` / `buttonClass`                                                                                                                                  | `primary` (graphite), `outline`, `highlight` (soft Terracotta), `ghost` |
| `Card`, `CardTitle`                                                                                                                                       | `tone`: `surface`, `panel`                                              |
| `Chip`                                                                                                                                                    | `cleared`, `active`, `idle`, `level`                                    |
| `Progress`                                                                                                                                                | `tone`: `brand`, `success`, `neutral`, `link`                           |
| Layout: `AppShell`, `TopBar`, `SidebarNav`, `SidebarToggle`, `MobileNav`, `Logo`/`LogoMark`, `PageHeader`, `PlannedPage`. Avatar: `components/ui/avatar`. |

## Charts

Follow the dataviz rules: single series has no legend, today in `brand`, others `panel`; hover tooltip per bar; an sr-only table; no dual axes.

## Motion and accessibility

≤ 200 ms colour/opacity transitions; honour `prefers-reduced-motion`. Semantic HTML, visible focus ring (`ring`), labels on all controls, `aria-current` on nav, state in text (not colour alone).
