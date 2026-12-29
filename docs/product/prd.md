# Lakshved — Product Requirements Document (PRD)

- Owner: founder · Version 1.0 · 29 Dec 2026
- Related: vision (`vision.md`), requirements table (`brd.md`), stories (`user-stories.md`), tests (`assessment-design.md`), badges (`gamification.md`), design (`../design/decisions.md`)

## 1. Problem

Engineers preparing for a switch have roadmaps in one place, notes in another, and no honest signal of "am I ready?". Reading feels like progress; interviews prove it isn't.

## 2. Goal

Make interview readiness **measurable and daily**: short MCQ papers per subject and level, instant explanations, weak topics to fix, and a visible record of growth. Target: a learner who clears Advanced in the core + their role subjects can crack 15–20 LPA roles in India.

## 3. Users

| User                              | Need                                                                              |
| --------------------------------- | --------------------------------------------------------------------------------- |
| Learner (founder + 2 friends now) | Know what to do today, prove each subject level, fix weak topics fast             |
| Admin (founder)                   | Invite people, add/curate questions (incl. Excel upload), create and assign tests |
| Later: paying learners            | Same, plus more targets and roles                                                 |

## 4. Core concepts

- **Target**: a goal (AI engineer, a company interview) that includes the mandatory **core** (DSA, OS, CN, DBMS, OOPs and SOLID) plus role subjects.
- **Subject → Level → Topic**: levels are **Emerging, Proficient, Advanced** (ADR-0015).
- **Paper**: 15–25 MCQs, 20–30 minutes, generated from a question bank; **80% on 2 different papers clears a level**.
- **Question bank**: default questions in git (`content/question-banks/`), plus admin questions in the database.

## 5. Scope by release

| Release                     | Includes                                                                                                                                                      | Status                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| R0 Foundation               | App shell, design, Google sign-in (invite-only), roles, profile with cropped photo                                                                            | ✅ built (Google needs founder's OAuth keys) |
| R1 Tests                    | Question schema, default banks for Python, OS, OOPs, SOLID (Emerging first), paper runner, results, weak topics, level clearing, real Subjects/Dashboard data | next                                         |
| R2 Admin authoring          | Custom questions, Excel template upload with checks, export to Excel, custom tests, assign to people                                                          |                                              |
| R3 Gamification + portfolio | XP, user levels, badges per subject level, streaks, profile/portfolio page (badges, skills, heatmap)                                                          |                                              |
| R4 Learning loop            | DSA revision, My plan, Go deep, revision queue                                                                                                                |                                              |
| R5 AI                       | Interview Prep with own AI key                                                                                                                                |                                              |
| R6 Go live                  | Vercel + Neon + Blob, monitoring                                                                                                                              |                                              |
| R7 Last                     | Ask my notes (RAG)                                                                                                                                            |                                              |

## 6. Functional requirements (R1–R3)

**Tests (R1)**

1. A learner picks a subject level and starts a paper; one question per screen, progress bar, timer, auto-submit at 0.
2. After each answer: correct/incorrect (green/amber), a short simple-English explanation, an Indian example where useful, 1–2 links.
3. Result: score vs 80%, per-topic accuracy, "Learn these, then go again", fresh paper button.
4. Wrong questions come back (revision after 1, 3, 7 days; and in the next paper of that level).
5. A level is cleared after ≥ 80% on 2 papers that share ≤ 30% of questions; the next level unlocks.
6. Readiness % per subject = 30% Emerging + 40% Proficient + 30% Advanced (each = average of best two paper scores at that level).

**Admin authoring (R2)** 7. Admin sees all banks (default + custom) per subject/level/topic, with counts. 8. Admin downloads an Excel template, uploads a sheet; every row is checked (missing answer, duplicate, missing explanation = rejected, unknown subject/topic); preview shows Ready/Problem; admin publishes only Ready rows. 9. Admin exports any bank (or results) to Excel. 10. Admin can hide a default question, edit a copy of it, or add custom questions to any subject (Python, DSA, OS, RAG…). 11. Admin creates a custom test (name, source, count, minutes, pass mark, order, assignees, bring back wrong) and assigns it.

**Gamification + portfolio (R3)** 12. XP, user levels, badges (subject-level badges + behaviour badges), daily streak, per `gamification.md`. 13. Profile/portfolio page: photo, target, level, XP, badges, skill levels per subject, last 5 weeks heatmap.

## 7. Non-functional

Simple English everywhere; Indian examples; accessible (WCAG AA); phone to monitor; light and dark; secrets only in env; every rule unit-tested; content validated in CI.

## 8. Success metrics (first 3 months)

- Each of the 3 users takes ≥ 4 papers a week.
- Each clears Emerging in all core subjects.
- Founder can add 50 questions by Excel in under 15 minutes.

## 9. Out of scope (now)

Coding judge, video lessons, social feed, payments, AI news (parked).

## 10. Open questions

1. AI answer allowance (200/day): applies to each learner's own key?
2. Second target "Infosys SP / SDE" with Java and Spring Boot: when?
