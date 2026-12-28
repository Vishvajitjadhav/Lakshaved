# Master plan

| Batch | Goal                                                                                                                                                 | Stories             | Status  |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ------- |
| 0     | Foundation: scaffold, docs, ADRs, Docker, CI, content                                                                                                | —                   | ✅      |
| 0.5   | Adopt founder UI (ADR-0010): tokens, fonts, logo, shell, Dashboard UI (demo data), Subjects                                                          | US-01, US-02 (UI)   | ✅      |
| 0.6   | Core subjects shared by every target (ADR-0011); AI news parked                                                                                      | US-02               | ✅      |
| 1     | Database: Prisma 7 + Postgres, auth + invite tables, migrations, seed (ADR-0012)                                                                     | —                   | ✅      |
| 2     | Sign-in with Google, invite list, roles, admin People screen, profile with photo, saved theme (ADR-0013)                                             | US-03, US-16, US-17 | ✅      |
| 3     | Tests: paper + question schema, first papers (Beginner: DSA, OS, CN, DBMS, OOPs, Python, LLM), test screens, scoring, stage clearing, Playwright E2E | US-04–07            | ⬜ next |
| 4     | Learning loop: DSA revision, My plan, Go deep, XP/streaks/badges, live dashboard, search                                                             | US-08–11            | ⬜      |
| 5     | Interview Prep with the learner's own AI key (BYOK)                                                                                                  | US-13–14            | ⬜      |
| 6     | Admin: question sheet upload, test settings, assign                                                                                                  | US-15               | ⬜      |
| 7     | Go live for friends: Vercel + Neon + Blob, monitoring, backups                                                                                       | —                   | ⬜      |
| 8     | **Ask my notes (RAG), built last:** pgvector, uploads, chunking, embeddings, cited answers                                                           | US-12               | ⬜ last |
| Later | Placement test, more targets, payments (Razorpay)                                                                                                    | —                   | ⬜      |

Content track (alongside 3–6): write papers subject by subject with the content-authoring skill.
Architecture page (diagrams, costs, how tests work): https://claude.ai/artifact/NvTnrP9xGADggTxSQcs9KZ (private to the founder; share from its page).

Batch 2.5 (done): Terracotta accent + continuous top bar + collapsible white sidebar (ADR-0014). Options canvas: https://claude.ai/artifact/4vTLtfFGak3Nc1vsTSSgVs
