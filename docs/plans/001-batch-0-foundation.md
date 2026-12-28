# Batch 0 — Foundation

Goal: a running, documented skeleton that every later batch builds on.

| #   | Task                                                                                | Status                    |
| --- | ----------------------------------------------------------------------------------- | ------------------------- |
| 1   | Next.js 16 + TS + Tailwind 4 scaffold, `npm run dev` with hot reload                | ✅                        |
| 2   | Scripts: dev, build, typecheck, lint, format, test, check                           | ✅                        |
| 3   | `.gitignore`, `.gitattributes`, `.env.example`, `.nvmrc`                            | ✅                        |
| 4   | Docker Compose (app + Postgres), `Dockerfile.dev`, devcontainer                     | ✅                        |
| 5   | GitHub Actions CI                                                                   | ✅                        |
| 6   | Docs: vision, BRD summary, user stories, architecture, design system                | ✅                        |
| 7   | ADRs 0001–0009                                                                      | ✅                        |
| 8   | CLAUDE.md + skills (feature-workflow, frontend-ui, testing, content-authoring, adr) | ✅                        |
| 9   | Design tokens, light/dark theme, AppShell, Button/Card/Progress                     | ✅                        |
| 10  | AI Engineer roadmap YAML + Zod schema + tests                                       | ✅                        |
| 11  | Today dashboard shell (US-01) + roadmap overview (US-02)                            | ✅                        |
| 12  | Push to `Vishvajitjadhav/Lakshaved` main                                            | ⬜ needs GitHub connected |

Notes

- The original BRD .docx and the reference zip were not available in the cloud session; `docs/product/` was written from the kickoff brief. Reconcile with the .docx later.
- `docker compose up` not run in the cloud session (no Docker daemon); run once on a laptop.
