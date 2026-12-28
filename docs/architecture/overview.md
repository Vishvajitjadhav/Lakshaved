# Architecture overview

## Shape

A single **Next.js full-stack app** (modular monolith). Server Components read data directly;
mutations go through Server Actions; Route Handlers only for streaming LLM output and webhooks.

```
Browser ──► Next.js (App Router)
              ├─ app/            routes: thin, compose features
              ├─ features/*      vertical slices (UI + domain + server)
              ├─ components/ui   shared primitives (design system)
              └─ lib/            cross-cutting utilities (db, auth, env, llm)
                     │
                     ├─► PostgreSQL (Prisma)       users, attempts, notes, plans
                     ├─► content/*.yaml            roadmaps + question banks (git-versioned)
                     └─► LLM provider (BYOK)       Groq / Gemini / OpenAI-compatible
```

## Folder layout

```
content/                 core/*.yaml (DSA + CS fundamentals, every target), roadmaps/*.yaml (targets),
                         question-banks/<skill>/<level>-<n>.yaml
src/app/                 routes only (page, layout, loading, error)
src/features/<name>/
  domain/                pure TS: types, schemas, rules (scoring, levels). No I/O. 100% unit-tested
  server/                data access + actions ("server-only")
  components/            feature UI
  index.ts               public client-safe API — the only import path for other code
  server.ts              public server API
src/components/ui/       Button, Card, Progress… (design-system primitives)
src/components/layout/   AppShell, theme
src/lib/                 cn, env, db, auth, llm (as added)
```

## Features (planned slices)

| Feature          | Owns                                                   |
| ---------------- | ------------------------------------------------------ |
| `roadmap`        | Roadmap/skill/level content, enrolment, progress views |
| `assessment`     | Tests, attempts, scoring, results, weak-topic analysis |
| `notes`          | Personal notes, revision mode                          |
| `revision`       | Spaced revision queue                                  |
| `progress`       | Streaks, badges, skill radar                           |
| `interview-prep` | Prep inputs, LLM plan generation, saved plans          |
| `admin`          | Content CRUD                                           |

## Data model

Live now (Batch 1–2): `User` (role, dailyGoalMinutes, theme, image), `Session`, `Account`, `Verification`, `Invite`. See `prisma/schema.prisma`.

Planned (added in the batch that needs each):

```
User(id, email, name, role: LEARNER|ADMIN)
Enrollment(userId, roadmapId, startedAt)
Attempt(id, userId, testId, startedAt, submittedAt, scorePct, passed)
AttemptAnswer(attemptId, questionId, chosenOptionId, correct, topic)
SkillLevelStatus(userId, skillId, level, bestScorePct, clearedAt)
Note(id, userId, skillId?, topic?, questionId?, body, updatedAt)
RevisionItem(userId, topic, skillId, dueAt, interval)
PrepPlan(id, userId, company, role, jd, resumeText, daysLeft, hoursPerDay, output JSON)
ApiKey(userId, provider, cipherText, iv, last4)
```

Targets include the core (`includes: [core]`); `mergeRoadmap` puts core groups first (ADR-0011).
Roadmaps, tests and questions are **content** (YAML, by stable id), not DB rows — see ADR-0006.
Attempts reference them by id, so content edits never break history (questions are versioned by id; change meaning → new id).

## Key flows

1. **Take test:** load test YAML → shuffle options → client timer → Server Action submits answers → `assessment/domain/score.ts` grades → persist Attempt → result page.
2. **Interview prep:** form → Server Action validates (Zod) → decrypt user key → LLM call with versioned prompt (`features/interview-prep/prompts/`) → structured JSON validated by Zod → saved PrepPlan.
