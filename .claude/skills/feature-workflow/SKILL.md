---
name: feature-workflow
description: Use when asked to build, change or add any feature, screen or behaviour in Lakshaved. Enforces vision → ADR check → plan → build → test → record.
---

# Feature workflow

1. **Fit check.** Read `docs/product/vision.md` and the relevant ADRs. If the request conflicts (off-vision, breaks the design system, adds an unapproved library), say so plainly and offer 2–3 compliant options. Don't build the conflicting version.
2. **Locate.** Find the user story in `docs/product/user-stories.md` (add one if new) and its batch in `docs/plans/000-master-plan.md`.
3. **Plan.** Add or update tasks in the batch plan file (`docs/plans/NNN-*.md`) before coding.
4. **Reuse.** Search `src/components/ui`, `src/lib`, feature `index.ts` files. Extend, don't duplicate.
5. **Build** in the right layer (ADR-0003): rules in `domain/`, data in `server/`, UI in `components/`, routes thin.
6. **Test** per `.claude/skills/testing`. Run `npm run check`.
7. **Record.** Tick plan tasks, update story status, write/append the test report, add an ADR if a decision was made.
8. **Commit** with Conventional Commits.
