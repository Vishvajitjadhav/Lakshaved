# Master plan

| Batch | Goal                                                                                                                                               | Stories                         | Status                             |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------- |
| 0     | Foundation: scaffold, docs, ADRs, design tokens, Docker, CI, roadmap content                                                                       | US-01 (shell), US-02 (overview) | ✅ (push to GitHub pending access) |
| 1     | Database: Prisma + Postgres schema, migrations, seed, `lib/db`                                                                                     | —                               | ⬜                                 |
| 2     | Auth & roles: Better Auth, Learner/Admin, protected routes, enrolment                                                                              | US-03                           | ⬜                                 |
| 3     | Assessment: question-bank schema, first tests (Python, RAG, LLM Emerging), timed test UI, scoring, results, retake, level clearing, Playwright E2E | US-04–07                        | ⬜                                 |
| 4     | Learning loop: notes, revision queue, streaks, badges, skill radar, live Today dashboard                                                           | US-08–10                        | ⬜                                 |
| 5     | Interview Prep: BYOK keys, `lib/llm`, prep form, plan generation, saved plans                                                                      | US-11–12                        | ⬜                                 |
| 6     | Admin: content CRUD with the same schemas                                                                                                          | US-13                           | ⬜                                 |
| 7     | Launch to friends: production Dockerfile, deploy, error monitoring, backups                                                                        | —                               | ⬜                                 |
| Later | Placement test, more roadmaps, payments (Razorpay)                                                                                                 | FR-13–14                        | ⬜                                 |

Content track (runs alongside 3–6): write question banks skill by skill using the content-authoring skill.
