# ADR-0014: Terracotta accent, continuous top bar, collapsible white sidebar

- Status: Accepted
- Date: 2026-12-28
- Supersedes: ADR-0010's Tangerine colour and the graphite-sidebar / orange-top-bar layout (fonts, semantics and the rest of ADR-0010 still apply)
- Options compared: canvas "Lakshved layout and orange options" (6 shades × 6 frames)

## Context

Tangerine (#F26F38) felt childish, and a full-width orange bar plus a black sidebar is heavy for long reading sessions. White text on Tangerine is only 2.96:1.

## Decision

- **Accent: Terracotta `#C4532E`** (dark mode `#D37E62`). White text on it is 4.54:1. Soft tint `#F7E7E2` (`brand-soft`) for the active menu item, level chip and highlighted actions, always with graphite text.
- **Orange is an accent only:** active menu icon, progress, today's bar, level chip, logo V, focus ring. Never a large area.
- **Shell (frame A):** one continuous white top bar (`chrome`) across the whole width, logo at its left above the sidebar; white sidebar below it in light mode (`#16171A` in dark); grey work area (`ground` `#F3F3F5`); hairline borders.
- **Collapsible sidebar:** 240 px ↔ 76 px icons-only; the logo shrinks to the V mark. State is stored in `localStorage` and applied before paint via `data-sidebar="collapsed"` on `<html>` (Tailwind `collapsed:` variant), so nothing flashes.
- **Graphite panels** (sign-in side, banners) use the fixed `inverse` tokens, not the sidebar.
- Next.js' dev badge moves to bottom-right (the collapse button lives bottom-left).

## Consequences

Calmer screens; one clear place for the accent. Tokens `topbar`, `sidebar`, `highlight` are removed; use `chrome`, `brand-soft`, `inverse`.
