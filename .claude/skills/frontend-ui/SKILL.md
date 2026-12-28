---
name: frontend-ui
description: Use for any UI work in Lakshaved — pages, components, styling, colours, fonts, layout, dark mode, responsiveness.
---

# Frontend UI

Read `docs/design/design-system.md` first. Then:

- **Tokens only:** `bg-bg`, `bg-surface`, `bg-surface-2`, `text-ink`, `text-muted`, `border-border`, `bg-accent`, `text-accent`, `bg-accent-soft`, `text-success|warning|danger`. Never hex or `bg-green-500`.
- **Primitives first:** `Button` (primary/secondary/ghost), `Card`, `CardTitle`, `Progress` from `@/components/ui`. New variant → add to the primitive + design doc.
- **One primary button per view.**
- **Spacious:** page `max-w-6xl px-5 md:px-8`, sections `space-y-12`, grids `gap-5`, cards `p-6 md:p-8`.
- **Type:** titles `font-display` (Literata), body inherits Atkinson 17 px, long text (notes, explanations, plans) in `.prose-reading`, meta `text-sm text-muted`. No text below 12 px, no light weights for body.
- **Eye comfort:** no pure white/black, no large saturated areas; users read here for hours.
- **Server Components by default;** `"use client"` only for state, effects or browser APIs, and keep those components small.
- **Responsive + themes:** check 390 px, 1440 px, ≥1920 px in light and dark (Playwright screenshot at deviceScaleFactor 1 for self-checks).
- **A11y:** semantic elements, labels, focus ring, `h-11` touch targets, AA contrast.
- Next.js 16 APIs differ from older versions: read `node_modules/next/dist/docs/` when unsure.

Declining example: "Make the button bright green" → "Green is reserved for passed results (ADR-0004). Use `primary` (sage-teal) for the main action, or `secondary` if it's not the main action."
