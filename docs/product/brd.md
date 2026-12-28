# Business requirements (summary)

> Sources: founder's BRD and user stories (Word doc, outside the repo, not yet reconciled), kickoff brief (2026-12-28),
> and the founder's UI design [`docs/design/Lakshved-UI.pdf`](../design/Lakshved-UI.pdf). The repo copy is what Claude and the team read.

## Roles

| Role    | Can                                                                                                                      |
| ------- | ------------------------------------------------------------------------------------------------------------------------ |
| Learner | Set targets, take papers, see results and weak topics, revise DSA, keep notes, ask notes, use My plan and Interview Prep |
| Admin   | Upload question banks, create and assign tests, edit targets and subjects, manage users                                  |

## Core concepts

- **Target**: a goal with a deadline (e.g. "AI engineer switch", "Infosys SP"). Owns the plan.
- **Subject**: e.g. Python, RAG, SQL and DBMS. Grouped into Coding, CS fundamentals, Building software, AI engineering.
- **Stage**: Beginner → Middle → Advanced. Cleared at **80% on 2 different papers**.
- **Paper**: a 20–30 minute MCQ test (15–25 questions, shuffled), mostly scenario-based.

## Functional requirements

| ID    | Requirement                                                                                                                                                                               | Screen (PDF)    | Batch                       |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | --------------------------- |
| FR-1  | Target content: groups → subjects → stages → topics → papers                                                                                                                              | Subjects        | 0 ✅ content                |
| FR-2  | App shell: sidebar nav, top bar with search, streak, level, avatar; light + dark                                                                                                          | All             | 0 ✅                        |
| FR-3  | Dashboard: greeting, target countdown + on-track, target covered, Three things today, daily analysis, Fix these next, How ready am I, AI news                                             | 1. Dashboard    | 0 ✅ UI (demo data), 4 live |
| FR-4  | Accounts with Learner/Admin roles                                                                                                                                                         | —               | 2                           |
| FR-5  | Paper: one question per screen, progress, pass mark, code blocks                                                                                                                          | 4a              | 3                           |
| FR-6  | Explanation right after each answer; amber for wrong, green for correct; optional "coming from X" bridge                                                                                  | 4b              | 3                           |
| FR-7  | Result: score vs pass mark, "Learn these, then go again", fresh-shuffle retake; wrong questions come back                                                                                 | 4c              | 3                           |
| FR-8  | Stage clearing (80% × 2 papers), readiness % per subject                                                                                                                                  | 2, 1            | 3                           |
| FR-9  | DSA: problem lists (mine, company, due), spaced revision with counter, brute/better/optimal + complexity, own notes, LeetCode link                                                        | 3. DSA          | 4                           |
| FR-10 | My plan: multiple targets, days left, minutes/day, on-track verdict, 1/5 time reserved for revision/tests, covered so far, weekly split                                                   | 7. My plan      | 4                           |
| FR-11 | Go deep: one subject for 45 min–2.5 h; target plan re-plans itself                                                                                                                        | 8. Go deep      | 4                           |
| FR-12 | Profile: XP and levels, 5-week heatmap, badges, "How you earn XP" (2 / 10 / 15 / 100)                                                                                                     | 9. Profile      | 4                           |
| FR-13 | Ask my notes: upload PDFs/Markdown, cited AI answers, "Just find the page" without AI, daily AI allowance, quiz me / save to revision, open in ChatGPT/Gemini                             | 5. Ask my notes | 5                           |
| FR-14 | Interview Prep (from AI Interview Pilot): company, experience, resume, JD, days left, hours/day → day-by-day plan, intro, company brief, likely questions, questions to ask, salary range | —               | 5                           |
| FR-15 | Bring-your-own LLM key (Groq, Gemini, OpenAI-compatible), encrypted                                                                                                                       | —               | 5                           |
| FR-16 | Admin: spreadsheet template, upload, row checks (missing answer, duplicate, missing explanation = rejected), test settings, assign, bring back wrong questions                            | 6. Admin        | 6                           |
| FR-17 | Search across notes, questions, problems                                                                                                                                                  | Top bar         | 4–5                         |
| FR-18 | Placement test, payments                                                                                                                                                                  | —               | Later                       |

## Non-functional

- Responsive (phone, laptop, monitor), light + dark, comfortable for long reading.
- Same environment on every machine (Docker / devcontainer). Secrets only in `.env`; user keys encrypted.
- WCAG AA contrast, keyboard navigable, state never shown by colour alone.

## Open questions for the founder

1. **AI news:** source? (RSS of chosen blogs is cheapest; needs an ADR.)
2. **AI answer allowance (200/day):** whose key pays? Assumed: the user's own key (ADR-0007), so the limit is a cost guard you set.
3. **Subjects outside AI target** (Java, Spring Boot, design patterns, testing) appear in the design: add as a second target ("Infosys SP") in Batch 4?
4. **OS and networks:** the design merges them; content keeps OS and CN separate so tests stay focused. Merge only in display?
