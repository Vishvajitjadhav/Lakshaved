# Design system

Source of truth for every visual decision (ADR-0004). Tokens are implemented in `src/app/globals.css`.
**Use semantic tokens only** (`bg-surface`, `text-muted`, `bg-accent`); never raw hex or Tailwind palette colours (`bg-green-500`).

## Feel

Built for **long sessions** — engineers reading notes, explanations and plans for hours. Calm, warm, spacious, easy on the eyes.
Cream paper in light mode, warm charcoal in dark mode. One brand colour (sage-teal). Whitespace is a feature: when in doubt, add space, remove borders.

## Eye-comfort rules

- No pure white (#FFF) or pure black (#000) anywhere: they cause glare and halation.
- Body contrast ~13:1: well above AA (4.5:1) but softer than black-on-white (21:1). Muted text ≥ 5.5:1.
- Dark mode is warm charcoal with off-white text, never bright white on black.
- Body 17 px, line-height 1.65; reading text 18 px, line-height 1.75, max 68 characters per line.
- No saturated large surfaces, no animations beyond 200 ms, honour `prefers-reduced-motion`.

## Colour tokens

| Token                            | Light                       | Dark                        | Use                                           |
| -------------------------------- | --------------------------- | --------------------------- | --------------------------------------------- |
| `bg`                             | #F5F1E8                     | #16140F                     | Page canvas                                   |
| `surface`                        | #FBF8F1                     | #1E1B16                     | Cards, inputs                                 |
| `surface-2`                      | #EEE8DB                     | #28241D                     | Hover, tracks, subtle fills                   |
| `ink`                            | #2A2620                     | #E4DDD0                     | Primary text (13–14:1)                        |
| `muted`                          | #665F53                     | #A0988A                     | Secondary text (≥ 5.6:1)                      |
| `border`                         | #E3DCCC                     | #353026                     | Hairlines                                     |
| `accent`                         | #2F6B5E                     | #7DBBA9                     | Primary actions, progress, focus ring         |
| `accent-soft`                    | #DCEAE3                     | #233631                     | Badges, selected states                       |
| `success` / `warning` / `danger` | #3A7444 / #946215 / #A8463A | #7CBF86 / #DDB060 / #DE8A7A | Results and validation **only** (all ≥ 4.9:1) |

Rules

- **One primary button per view.** Primary = `accent`. Everything else is `secondary` or `ghost`.
- Status colours are never decorative. Green = correct/passed, red = wrong/failed, amber = needs revision.
- New colour needed? Propose a token + ADR update. Don't hard-code it.
- Text contrast ≥ 4.5:1 (AA) in both themes.

## Typography

Three families, chosen for comfort over long reading sessions:

- **Atkinson Hyperlegible Next** (`font-sans`): UI and body. Made for legibility, with distinct I/l/1 and O/0 (good for technical text) and open shapes that stay clear at small sizes.
- **Literata** (`font-display`, `font-reading`): headings and long-form reading. Designed for hours of on-screen reading.
- **JetBrains Mono** (`font-mono`): code, tall x-height, unambiguous glyphs.

Atkinson draws zero with a slash (0 vs O never ambiguous). Intentional: Lakshaved is full of versions, ports, complexities and numbers.

| Role                                 | Font                          | Size (mobile → desktop)              | Weight  |
| ------------------------------------ | ----------------------------- | ------------------------------------ | ------- |
| Page title                           | Literata                      | 36 → 48 px (`text-4xl md:text-5xl`)  | 600     |
| Section heading                      | Literata                      | 24 px (`text-2xl`)                   | 600     |
| Card title                           | Atkinson                      | 18 px (`text-lg`)                    | 600     |
| Body (default)                       | Atkinson                      | 17 px, line-height 1.65              | 400     |
| Reading (notes, explanations, plans) | Literata via `.prose-reading` | 18 px, line-height 1.75, ≤ 68ch      | 400     |
| Small / meta                         | Atkinson                      | 14 px (`text-sm`), never below 12 px | 400–500 |
| Code                                 | JetBrains Mono                | 15 px                                | 400     |

Never use light (< 400) weights for body text; never justify text.

## Spacing & layout

- 4 px base. Use Tailwind steps: 2, 3, 4, 5, 6, 8, 10, 12, 14.
- Page: `max-w-6xl`, padding `px-5 md:px-8`, vertical `py-10 md:py-14`.
- Section gap `space-y-12`/`14`; card grid `gap-5`; card padding `p-6 md:p-8`.
- Breakpoints: phone < 640, tablet `sm`/`md`, laptop `lg`, monitor `xl` (3-column grids).
- Radius: cards `rounded-card` (16 px), controls `rounded-control` (12 px), pills `rounded-full`.
- Shadows: none by default; borders + surface contrast carry depth.

## Components

Build from `src/components/ui/*`. Existing: `Button` (primary, secondary, ghost), `Card`, `CardTitle`, `Progress`.
Need a variant? Add it to the primitive and to this table — don't restyle at the call site.

## Motion

150–200 ms ease-out on colour/opacity/width only. Respect `prefers-reduced-motion`.

## Accessibility

Semantic HTML first, visible focus ring (`ring` token), labels on every control, progress bars with `aria-valuenow`, touch targets ≥ 44 px (`h-11`).
