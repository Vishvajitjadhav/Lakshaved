# Batch 0.5 — Adopt the founder's UI design

Goal: the app looks like `docs/design/Lakshved-UI.pdf`, with real content where it exists and clearly labelled demo data elsewhere.

| #   | Task                                                                                                        | Status                 |
| --- | ----------------------------------------------------------------------------------------------------------- | ---------------------- |
| 1   | ADR-0010 (supersedes 0004); design-system rewrite; PDF stored in `docs/design/`                             | ✅                     |
| 2   | Tokens (light + derived dark), AA fixes for text on tints                                                   | ✅                     |
| 3   | Fonts: Outfit, Figtree, JetBrains Mono                                                                      | ✅                     |
| 4   | Logo (V + dot), sidebar nav, mobile drawer, top bar (search, streak, level, avatar, theme)                  | ✅                     |
| 5   | Primitives: Button (primary/outline/highlight/ghost), Card (surface/panel), Chip, Progress tones            | ✅                     |
| 6   | Dashboard UI with demo data: Three things today, daily analysis chart, Fix these next, How ready am I       | ✅                     |
| 7   | Rules + tests: `readinessTone`, `weekSummary`, `formatMinutes`, `stageStates`, `isStageCleared`             | ✅                     |
| 8   | Content: Beginner/Middle/Advanced, 80% × 2 papers, four groups; fixed topics split by commas + schema guard | ✅                     |
| 9   | Subjects screen from real content                                                                           | ✅                     |
| 10  | Placeholder pages for My plan, DSA, Tests, Ask my notes, Admin (with batch and scope)                       | ✅                     |
| 11  | BRD, user stories, master plan updated with screens 1–9                                                     | ✅                     |
| 12  | Push to GitHub                                                                                              | ⬜ needs GitHub linked |

Follow-up (0.6): core subjects split into `content/core/core.yaml`; AI news removed from the dashboard (parked).

Deferred: Profile (screen 9) and Go deep (8) have no route yet (Batch 4). Search box is visual only (Batch 4–5).
