# Master plan

| Batch | Goal                                                                                                                                                 | Stories           | Status |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ------ |
| 0     | Foundation: scaffold, docs, ADRs, Docker, CI, content                                                                                                | —                 | ✅     |
| 0.5   | Adopt founder UI (ADR-0010): tokens, fonts, logo, shell, Dashboard UI (demo data), Subjects (real content), placeholders for other screens           | US-01, US-02 (UI) | ✅     |     | 0.6 | Core subjects shared by every target (ADR-0011); AI news parked | US-02 | ✅  |
| 1     | Database: Prisma + Postgres schema (users, attempts, stage status, notes, DSA problems, plans), migrations, seed, `lib/db`                           | —                 | ⬜     |
| 2     | Auth & roles: Better Auth, Learner/Admin, protected routes                                                                                           | US-03             | ⬜     |
| 3     | Tests: paper schema + first papers (Python, RAG, LLM Beginner ×2 each), question/explanation/result screens, scoring, stage clearing, Playwright E2E | US-04–07          | ⬜     |
| 4     | Learning loop: DSA revision, My plan, Go deep, XP/streaks/badges/profile, live dashboard, search                                                     | US-08–11          | ⬜     |
| 5     | AI features: BYOK keys, `lib/llm`, Ask my notes (upload, embeddings, cited answers), Interview Prep                                                  | US-12–14          | ⬜     |
| 6     | Admin: sheet template, upload + row checks, test settings, assign                                                                                    | US-15             | ⬜     |
| 7     | Launch to friends: production Dockerfile, deploy, monitoring, backups                                                                                | —                 | ⬜     |
| Later | Placement test, more targets, payments (Razorpay)                                                                                                    | —                 | ⬜     |

Content track (alongside 3–6): write papers subject by subject with the content-authoring skill.
Push to GitHub: pending account link (see `docs/plans/001-batch-0-foundation.md`).
