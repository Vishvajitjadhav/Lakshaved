# ADR-0004: Design system and theming

- Status: Superseded by ADR-0010
- Date: 2026-12-28

## Context

The app must feel calm and spacious on phone, laptop and monitor, in light and dark mode, and stay consistent as features are added.

## Decision

- Visual rules live in `docs/design/design-system.md`; tokens in `src/app/globals.css`.
- Palette: cream/charcoal neutrals + one sage-teal accent; status colours reserved for results.
- Built for long reading sessions: no pure white/black, body contrast ~13:1 (≥ AA, below glare levels), 17 px body, 68ch reading measure.
- Fonts: Atkinson Hyperlegible Next (UI/body), Literata (headings + long reading), JetBrains Mono (code) via `next/font`.
- Dark mode: `.dark` class on `<html>`, default from OS, user override in localStorage.
- Components use semantic tokens only. New colours, fonts or primitives require updating the design system (and this ADR if the rule changes).
- Mobile-first; every screen checked at 390 px, 1440 px and ≥ 1920 px.

## Consequences

Requests like "make this button bright green" are declined with token-based alternatives (e.g. `primary`, `secondary`, or `success` if it signals a passed result).
