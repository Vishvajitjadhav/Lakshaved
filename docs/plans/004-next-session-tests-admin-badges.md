# Plan 004 — Tests, admin question bank, badges (next session starts here)

Read first: `CLAUDE.md`, `docs/product/prd.md`, `docs/product/assessment-design.md`, `docs/product/gamification.md`, `docs/design/decisions.md`.
Levels are **Emerging / Proficient / Advanced** (ADR-0015). Build in this order; each batch ends with `npm run check`, a browser run, a test report and a commit.

## Batch 3 — Tests (R1)

| #    | Task                                                                                                                                                                                                                                                            | Notes                                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 3.1  | ✅ Question schema (Zod) + loader for `content/question-banks/<subject>/<level>/<topic>.yaml`; CI test validates every file, ids unique, topics exist in the subject level                                                                                      | skip files starting with `_`                           |
| 3.2  | 🟨 Emerging drafted (Python 54, OS 49, OOPs 53 incl. SOLID basics), awaiting founder review. **Default banks, Emerging first**: Python, OS, OOPs, SOLID: ≥ 45 questions each (3× a 15-question paper), every topic covered, Indian examples, simple English     | Claude drafts → founder reviews → commit               |
| 3.3  | Prisma: `Attempt` (user, subject, level, seed, questionIds, startedAt, submittedAt, score), `AttemptAnswer` (question, chosen, correct, topic, ms), `LevelStatus` (user, subject, level, bestScores, clearedAt), `RevisionItem` (user, questionId, dueAt, step) | one migration                                          |
| 3.4  | Paper generator (domain, pure, tested): random draw per attempt, topic coverage, kind mix, exclude recent, ≤ 30% wrong-again, **shuffle questions and options per attempt**, seeded and saved                                                                   | §7 of assessment design                                |
| 3.5  | Scoring + clearing + readiness + weak topics (domain, tested)                                                                                                                                                                                                   | §8                                                     |
| 3.6  | Test screens: start → question (design 4a) → instant explanation (4b) → result (4c) → new paper                                                                                                                                                                 | timer + auto-submit                                    |
| 3.7  | Subjects + dashboard use real data (levels, readiness, fix-these-next); remove demo data where real exists                                                                                                                                                      |                                                        |
| 3.8  | Playwright E2E: sign in → take paper → result → retake shows a different order                                                                                                                                                                                  | first E2E suite                                        |
| 3.2a | ✅ Admin → Question bank (read-only, pulled forward from 4.3): subject → level → topic counts vs target, "needs more", full question preview, file problems listed; reads `content/` on every request in dev                                                    | paper size and bank depth in `content/assessment.yaml` |

Then Proficient banks (3.2 again), then Advanced.

## Batch 4 — Admin question bank + Excel (R2)

| #   | Task                                                                                                                                         |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.1 | ADR-0016: admin questions in DB alongside git defaults; `exceljs` for Excel                                                                  |
| 4.2 | Prisma: `Question` (source admin), `QuestionOverride` (hide/edit a default), `UploadLog`; loader merges git + DB                             |
| 4.3 | Admin → Question bank: subject/level/topic tree with counts, "needs more" warnings, search, filters, preview                                 |
| 4.4 | Add one (form + live preview), copy-and-edit a default, hide/unhide                                                                          |
| 4.5 | Excel wizard: template download → upload → per-row checks → fix/skip → publish → log                                                         |
| 4.6 | Export bank / results to .xlsx (round-trips with the template)                                                                               |
| 4.7 | Custom tests: settings (name, source, count, minutes, pass mark, order, assignees, bring back wrong), assign; learner sees "Assigned to you" |

## Batch 5 — Gamification + portfolio (R3)

| #   | Task                                                                                                                    |
| --- | ----------------------------------------------------------------------------------------------------------------------- |
| 5.1 | `XpEvent` table; XP rules with anti-farming guards (domain, tested)                                                     |
| 5.2 | User level formula; top bar shows real streak and level                                                                 |
| 5.3 | Badges: subject-level, group, habit; award service; never revoked                                                       |
| 5.4 | Profile/portfolio page (design screen 9): level bar, badges grid, 5-week heatmap, skills per subject, "How you earn XP" |

## Later batches

6 Learning loop (DSA revision, My plan, Go deep) · 7 Interview Prep (own AI key) · 8 Go live (Vercel + Neon + Blob) · 9 Ask my notes (RAG), last.

## Before going live (founder)

- Google OAuth client (README); Neon project → `DATABASE_URL`; Vercel Blob token; env vars in Vercel; add the Vercel URL to Google's redirect URIs.
