---
name: frontend-ui
description: Use for any UI work in Lakshved — pages, components, styling, colours, fonts, layout, dark mode, responsiveness.
---

# Frontend UI

Read `docs/design/design-system.md` (and the screens in `docs/design/Lakshved-UI.pdf`) first. Then:

- **Tokens only:** `bg-ground`, `bg-surface`, `bg-panel`, `text-ink`, `text-muted`, `bg-primary`, `bg-brand`, `bg-highlight`, `bg-hint`, `text-link`, `text-success-ink`, `text-wrong-ink`… Never hex or `bg-red-500`.
- **Primitives first:** `Button`/`buttonClass` (primary, outline, highlight, ghost), `Card` (surface/panel), `Chip`, `Progress` from `@/components/ui`. New variant → add it to the primitive and the design doc.
- **Semantics:** green = correct/cleared, **amber = wrong (never red)**, tangerine = brand/in progress, peach = highlighted action. Graphite text on tangerine, never white.
- **Screens follow the PDF:** match its layout and copy tone (short, plain sentences: "Fix these next", "Learn these, then go again").
- **Server Components by default;** `"use client"` only for state, effects or browser APIs; keep them small.
- **Responsive + themes:** check 390 px, 1440 px, ≥1920 px in light and dark.
- **A11y + eye comfort:** semantic elements, labels, focus ring, 44 px targets, AA contrast (use `-ink` variants on tints), body 17 px, long text in `.prose-reading`.
- Charts: follow the dataviz rules in the design system.
- Next.js 16 APIs differ from older versions: read `node_modules/next/dist/docs/` when unsure.

Declining example: "Make the wrong answer red" → "The design reserves red: wrong answers are amber (ADR-0010). I'll use `wrong` for the border and `wrong-ink` for the text."
