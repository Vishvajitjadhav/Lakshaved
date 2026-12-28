# Business requirements (summary)

> Source: founder's BRD and user stories (Word doc, kept outside the repo) + kickoff brief of 2026-12-28.
> If the Word doc changes, update this file — the repo copy is what Claude and the team read.

## Roles

| Role    | Can                                                                                                  |
| ------- | ---------------------------------------------------------------------------------------------------- |
| Learner | Enrol in a roadmap, take tests, see results and weak topics, write notes, revise, use Interview Prep |
| Admin   | Create/edit roadmaps, skills, levels, tests and questions; manage users                              |

## Functional requirements

| ID    | Requirement                                                                                                                                                     | Batch               |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| FR-1  | Roadmap = groups → skills → levels (Emerging, Proficient, Advanced) → 1–3+ tests per level                                                                      | 0 ✅ (content)      |
| FR-2  | "Today" dashboard: today's date, today's goal, progress per skill                                                                                               | 0 (shell), 3 (live) |
| FR-3  | Accounts with Learner/Admin roles                                                                                                                               | 2                   |
| FR-4  | Timed MCQ tests (20–30 min, mostly scenario-based), auto-scored                                                                                                 | 3                   |
| FR-5  | Result shows score, pass/fail, weak topics, per-question explanation and reference links; retake                                                                | 3                   |
| FR-6  | Level cleared at pass mark (70 / 75 / 80 %); skill rating shown                                                                                                 | 3                   |
| FR-7  | Personal notes on any skill/topic/question; quick revision mode                                                                                                 | 4                   |
| FR-8  | Revision queue built from weak topics                                                                                                                           | 4                   |
| FR-9  | Gamification: streaks, level badges, skill radar                                                                                                                | 4                   |
| FR-10 | Interview Prep: company, experience, resume, JD, days left, hours/day → day-by-day plan, intro, company brief, likely questions, questions to ask, salary range | 5                   |
| FR-11 | Bring-your-own LLM key (Groq, Gemini, OpenAI-compatible), stored encrypted                                                                                      | 5                   |
| FR-12 | Admin UI for content                                                                                                                                            | 6                   |
| FR-13 | Placement test to suggest starting level                                                                                                                        | Later               |
| FR-14 | Payments                                                                                                                                                        | Later               |

## Non-functional

- Responsive: phone, laptop, large monitor. Light + dark theme.
- Same environment on every machine (Docker / devcontainer).
- Secrets only in `.env`; user API keys encrypted at rest.
- Accessible (WCAG AA contrast, keyboard navigable).

## Product input (Claude's recommendations, accepted unless revisited)

- **Gamify mastery, not points.** Streaks + level badges + a skill radar. Avoid XP leaderboards for now; with 3 users they add noise.
- **Spaced revision.** Wrong answers feed a revision queue (re-surface after 1, 3, 7 days).
- **Label AI output.** Salary ranges and "likely questions" from Interview Prep are AI estimates, not scraped facts, until a search API is added (ADR-0007).
