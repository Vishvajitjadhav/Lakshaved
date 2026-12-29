# Decided design (read this first for any UI work)

The look we chose, with samples, so it is never lost. Rules: `design-system.md`. Why: ADR-0010, ADR-0014, ADR-0015.
Options we compared (6 oranges × 6 layouts): canvas https://claude.ai/artifact/4vTLtfFGak3Nc1vsTSSgVs (private to the founder).

## The decision in one line

**Terracotta accent, continuous white top bar, white collapsible sidebar, grey work area, graphite text and buttons.** Orange is an accent, never an area.

## Colour samples

| Sample                                            | Token             | Light                  | Dark    | Where                                                             |
| ------------------------------------------------- | ----------------- | ---------------------- | ------- | ----------------------------------------------------------------- |
| ![](https://placehold.co/24x24/C4532E/C4532E.png) | `brand`           | **#C4532E Terracotta** | #D37E62 | active menu icon, progress, today's bar, logo V                   |
| ![](https://placehold.co/24x24/F7E7E2/F7E7E2.png) | `brand-soft`      | #F7E7E2                | #3A2620 | active menu item, level chip, "Retest only these" (graphite text) |
| ![](https://placehold.co/24x24/FFFFFF/E4E4E9.png) | `chrome`          | #FFFFFF                | #16171A | top bar, sidebar                                                  |
| ![](https://placehold.co/24x24/F3F3F5/F3F3F5.png) | `ground`          | #F3F3F5                | #0F1012 | work area behind cards                                            |
| ![](https://placehold.co/24x24/1B1C20/1B1C20.png) | `ink` / `primary` | #1B1C20 Graphite       | #ECECEE | text, main buttons                                                |
| ![](https://placehold.co/24x24/0B7A55/0B7A55.png) | `success`         | #0B7A55                | #4CC79A | correct, cleared, ready                                           |
| ![](https://placehold.co/24x24/B25E00/B25E00.png) | `wrong`           | #B25E00 Amber          | #E8A34A | wrong answers (never red)                                         |

(The coloured squares are images that need internet to show; the hex values are the source of truth.)

Rejected: Tangerine #F26F38 (too playful; white text 2.96:1), Ember, Copper, Sienna, Rust.

## Layout

- **Top bar (64 px)**: one white bar across the full width. Left: logo (full) above the sidebar; then search; right: streak, level chip, theme toggle, avatar.
- **Sidebar (240 px → 76 px)**: white, hairline border; items Dashboard, My plan, Subjects, DSA, Tests, Ask my notes, Admin (admins only). Collapse button at the bottom; collapsed shows icons and the logo becomes the V mark. Remembered per browser.
- **Work area**: grey ground, white cards (20 px radius), grey panels for plans.
- **Phone**: sidebar becomes a slide-out menu; logo shows as the V mark.

## Levels

Every subject has **Emerging → Proficient → Advanced** (ADR-0015). Never Beginner/Middle.

## Screens as built (28–29 Dec 2026)

|                                                   |                                                        |
| ------------------------------------------------- | ------------------------------------------------------ |
| Dashboard, light ![](decided/dashboard-light.png) | Sidebar collapsed ![](decided/dashboard-collapsed.png) |
| Dark mode ![](decided/dashboard-dark.png)         | Sign-in ![](decided/sign-in.png)                       |
| Crop photo dialog ![](decided/profile-crop.png)   | Phone ![](decided/phone.png)                           |

## Type

Outfit (headings), Figtree (text, 17 px body), JetBrains Mono (code). Long text uses `.prose-reading`.
