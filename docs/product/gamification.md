# Gamification: XP, levels, badges, streaks

- Version 1.0 · 29 Dec 2026 · Based on the founder's profile design (screen 9) and ADR-0015
- Principle: **reward learning, not clicking.** XP comes from proving and fixing knowledge, never from re-taking the same thing.

## XP (from the design)

| Action                                              | XP  | Guard against farming                                |
| --------------------------------------------------- | --- | ---------------------------------------------------- |
| Correct answer                                      | 2   | Only the first correct answer to a question per 24 h |
| Fixing a past mistake (was wrong, now right)        | 10  | Once per question                                    |
| Revising on the due day                             | 15  | Once per revision item per due date                  |
| Clearing a level (Emerging / Proficient / Advanced) | 100 | Once per subject level                               |

XP is stored as events (`XpEvent`: user, kind, amount, ref, createdAt), so totals can be recomputed and audited.

## User level

Level n needs `50 × n × (n − 1)` total XP: L2 = 100, L3 = 300, L4 = 600, L5 = 1,000, L6 = 1,500… The top bar shows the level; the profile shows "260 XP to level 5".

## Badges

**Subject-level badges** (the main collection), one per subject per level:

| Level      | Badge                 | Look                                   |
| ---------- | --------------------- | -------------------------------------- |
| Emerging   | "Python · Emerging"   | outline badge                          |
| Proficient | "Python · Proficient" | soft Terracotta badge                  |
| Advanced   | "Python · Advanced"   | solid graphite badge with Terracotta V |

**Group badges**

- _Core Emerging_: Emerging in all core subjects (DSA, OS, CN, DBMS, OOPs and SOLID).
- _Interview-ready core_: Proficient in all core subjects.
- _Target ready_: Advanced in every subject of your target.

**Habit badges** (from the design)

- _First clear_: cleared any level.
- _Comeback_: fixed a topic you got wrong twice.
- _Five a week_: five papers in one week.
- _Seven in a row_: a 7-day streak.
- _Bullseye_: 100% on any paper.
- _Halfway_: half of your target covered.

Badges are never taken away. Locked badges show as dashed outlines with "what's left" (e.g. "One day to go").

## Streak

A day counts when you finish a paper, or do a due revision, or study 15+ minutes. One free "skip day" per week keeps the streak (optional, decide in R3).

## Where it shows

Top bar (streak, level) · Dashboard (today's goal) · Profile/portfolio (level bar, badges grid, 5-week heatmap, "How you earn XP").
