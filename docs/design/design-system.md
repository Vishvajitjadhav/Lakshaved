# Design system — Lakshved UI ("H3 Bold")

Source design: [Lakshved-UI.pdf](Lakshved-UI.pdf) (ADR-0010). Tokens: `src/app/globals.css`.
**Use semantic tokens only** (`bg-surface`, `text-muted`, `bg-brand`…). Never raw hex, never Tailwind palette colours (`bg-red-500`).

## Feel

Bold but calm: graphite structure, one tangerine accent, lots of white space on a soft grey ground.
Engineers read here for hours, so readable text and low glare come before decoration.

## Colour tokens

| Token                                      | Light                       | Dark                          | Design name → use                                                                |
| ------------------------------------------ | --------------------------- | ----------------------------- | -------------------------------------------------------------------------------- |
| `ground`                                   | #F5F5F6                     | #121316                       | Ground → page background                                                         |
| `surface`                                  | #FFFFFF                     | #1B1C20                       | Cards                                                                            |
| `panel`                                    | #E6E6EA                     | #26272C                       | Panel → task and plan panels, bar tracks                                         |
| `ink`                                      | #1B1C20                     | #ECECEE                       | Graphite → text (15.6:1)                                                         |
| `muted`                                    | #5F6067                     | #A1A2AA                       | Grey → secondary text (≥ 5:1)                                                    |
| `primary` / `primary-ink`                  | #1B1C20 / #FFF              | #ECECEE / #1B1C20             | Graphite → main buttons                                                          |
| `sidebar`                                  | #1B1C20                     | #0D0E10                       | Side bar                                                                         |
| `brand` / `brand-ink`                      | #F26F38 / #1B1C20           | #F58A5C / #1B1C20             | Tangerine → active nav, progress, today. Text on it is graphite, **never white** |
| `topbar`                                   | #F26F38                     | #1B1C20 + tangerine underline | Top bar                                                                          |
| `highlight`                                | #FFC6A8                     | #5A3426                       | Peach → level chip, highlighted action ("Retest only these")                     |
| `hint`                                     | #FFE8DB                     | #2E2420                       | Soft peach → hints, wrong-answer explanation panel                               |
| `link`                                     | #B3440F                     | #FF9D6E                       | Deep orange → links, selected controls                                           |
| `success` / `success-ink` / `success-soft` | #0B7A55 / #086447 / #D3F0E3 | #4CC79A / same / #173A2E      | Green → correct, cleared, ready                                                  |
| `wrong` / `wrong-ink`                      | #B25E00 / #9A5000           | #E8A34A                       | Amber → wrong answers. **Never red**                                             |
| `neutral-bar`                              | #5F6067                     | #8B8C94                       | "Getting there" readiness bars                                                   |

Rules

- **One graphite primary button per card**; secondary = `outline`; emphasis-but-not-main = `highlight` (peach).
- Status colours carry meaning only, always with text: green = correct/cleared, amber = wrong, tangerine = in progress / needs work.
- Readiness bars: ≥ 60% green, 45–59% grey, < 45% tangerine (`readinessTone`).
- Text on a tint uses the `-ink` variant (`success-ink`, `wrong-ink`) to stay ≥ 4.5:1.
- New colour? Propose a token and update ADR-0010.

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

- Shell: sidebar 240 px (≥ `lg`), drawer below `lg`; sticky top bar 72 px; content max 1440 px, padding `px-4 md:px-6`.
- Cards: `rounded-card` (20 px), `p-6 md:p-7`, white on ground; panels use `tone="panel"`.
- Grid gaps `gap-6`; lists inside cards use hairline dividers (`divide-border`).
- Controls 44–48 px tall (`h-11`/`h-12`), radius 12 px.
- Check every screen at 390 px, 1440 px and ≥ 1920 px, in light and dark.

## Components (`src/components/ui`)

| Component                                                                                     | Variants                                                      |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `Button` / `buttonClass`                                                                      | `primary` (graphite), `outline`, `highlight` (peach), `ghost` |
| `Card`, `CardTitle`                                                                           | `tone`: `surface`, `panel`                                    |
| `Chip`                                                                                        | `cleared`, `active`, `idle`, `level`                          |
| `Progress`                                                                                    | `tone`: `brand`, `success`, `neutral`, `link`                 |
| Layout: `AppShell`, `TopBar`, `SidebarNav`, `MobileNav`, `Logo`, `PageHeader`, `PlannedPage`. |

## Charts

Follow the dataviz rules: single series has no legend, today in `brand`, others `panel`; hover tooltip per bar; an sr-only table; no dual axes.

## Motion and accessibility

≤ 200 ms colour/opacity transitions; honour `prefers-reduced-motion`. Semantic HTML, visible focus ring (`ring`), labels on all controls, `aria-current` on nav, state in text (not colour alone).
