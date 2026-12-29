# Start here (handoff for a new session)

**Where we are (29 Dec 2026):** foundation, design (Terracotta + continuous shell), Google sign-in (invite-only), roles, admin People, profile with cropped photo, Emerging/Proficient/Advanced levels, PRD and test design are done. 53 unit tests pass. Batch 3.1 done (question schema + bank loader + CI check). 3.2 Emerging banks drafted (156 questions: Python, OS, OOPs+SOLID basics) and Admin → Question bank (read-only) built; 122 tests.

**Next:** `docs/plans/004-next-session-tests-admin-badges.md`, Batch 3 (tests), task 3.3 (Prisma: Attempt, AttemptAnswer, LevelStatus, RevisionItem) once the founder has reviewed the Emerging banks at /admin/questions.

**Read:** `CLAUDE.md` → `docs/product/prd.md` → `docs/product/assessment-design.md` → `docs/design/decisions.md`.

**Local run:** `docker compose up -d db` → `npm run db:migrate` → `npm run dev` → http://localhost:3000 (dev login with an `ADMIN_EMAILS` address while `ALLOW_DEV_LOGIN=true`).

**Pending from founder:** Google OAuth keys; GitHub access for Claude (pushes are done manually from the zip until then).
