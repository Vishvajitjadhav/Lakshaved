# Lakshved — Claude guide

Test-driven upskilling for engineers: targets → subjects → stages (Emerging, Proficient, Advanced) → short MCQ papers (clear a stage at 80% on 2 papers) → weak topics + links → retake. Plus DSA revision, notes (Ask my notes), My plan and AI interview prep.
Vision: `docs/product/vision.md`. Docs index: `docs/README.md`.

## Before any work, read

1. `docs/plans/NEXT.md` (handoff) and `docs/plans/000-master-plan.md`: which batch we're in. Resume from the batch plan file.
2. ADRs relevant to the change (`docs/adr/README.md`). **ADRs are rules**; precedence ADR > design system > architecture > plan.
3. UI work: `docs/design/decisions.md` (chosen look) + `docs/design/design-system.md`. Tests/content: `docs/product/assessment-design.md`. Data/structure work: `docs/architecture/overview.md`.

## Behave like a product engineer, not a yes-machine

- If a request conflicts with the vision or an ADR (e.g. off-palette colours, a new library, skipping tests), **say so, cite the ADR, and offer compliant options**. Build the conflicting version only after an approved superseding ADR.
- Give your recommendation when there's a trade-off. Keep writing concise.

## Skills (`.claude/skills/`)

| Skill               | Use for                                                                   |
| ------------------- | ------------------------------------------------------------------------- |
| `feature-workflow`  | Any feature or behaviour change: fit check → plan → build → test → record |
| `frontend-ui`       | Any UI, styling, layout, theme work                                       |
| `testing`           | Writing tests; before finishing any change                                |
| `content-authoring` | Roadmaps, tests, MCQs in `content/`                                       |
| `adr`               | New or changed decisions                                                  |

## Stack (ADR-0002)

Next.js 16 App Router + React 19 + TypeScript strict · Tailwind 4 with design tokens · lucide-react icons · Zod 4 · Vitest/Testing Library (Playwright from Batch 3) · Postgres 17 + Prisma 7 (ADR-0012) · Better Auth, Google, invite-only (ADR-0013) · Vercel + Neon + Blob · Vercel AI SDK with BYOK keys (Batch 5) · Node 22 · Docker Compose + devcontainer.

## Code map (ADR-0003)

- `src/app/`: thin routes only.
- `src/features/<name>/{domain,server,components}` + `index.ts` (client-safe API) + `server.ts` (server API). Import features **only** through those two files.
- `domain/` = pure TS rules, fully unit-tested. `server/` starts with `import "server-only"`.
- `src/components/ui/`: design-system primitives (Button, Card, Progress). `src/lib/`: shared utils.
- `content/`: `core/` (DSA + CS fundamentals, mandatory for every target, ADR-0011), `roadmaps/` (targets), question banks; YAML validated by Zod (ADR-0006).

## Rules of thumb (ADR-0009, ADR-0005)

- Reuse before writing; extract on the second copy. Small files, strict types, no `any`, Zod at every boundary.
- Semantic colour tokens only; Terracotta is an accent, never an area (ADR-0014); amber for wrong (never red); one graphite primary per card; eye comfort first.
- Every domain rule and bug fix gets a test. `npm run check` must pass; run `npm run build` for route/config changes.
- After a task: tick the batch plan, update story status, add the test report, commit with Conventional Commits.
- Secrets only in `.env` (never committed); add new keys to `.env.example` and `src/lib/env.ts`.
- Auth: every Server Action starts with `requireUser()`/`requirePermission()`; queries are scoped to the user (ADR-0013). Session reads go inside `<Suspense>`.
- Schema change = `npm run db:migrate -- --name <what>`; commit the migration.

## Commands

`npm run dev` (http://localhost:3000) · `npm run check` · `npm test` · `npm run build` · `npm run format` · `docker compose up` (app + db) · `docker compose up -d db` (db only) · `npm run db:migrate` · `npm run db:seed` · `npm run db:studio`

## Next.js 16

@AGENTS.md
