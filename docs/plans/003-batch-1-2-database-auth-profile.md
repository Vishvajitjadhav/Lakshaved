# Batches 1–2 — Database, sign-in, roles, profile

| #   | Task                                                                                                                                           | Status     |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | Prisma 7 config, schema (User, Session, Account, Verification, Invite), first migration                                                        | ✅         |
| 2   | `src/lib/db.ts` (adapter-pg), `src/lib/env.ts` (Zod-validated env)                                                                             | ✅         |
| 3   | Better Auth: Google provider, sessions in DB, invite-only hook, roles, dev-only email login                                                    | ✅         |
| 4   | Access rules (`can`, `initialRole`, `maySignUp`) + tests                                                                                       | ✅         |
| 5   | `proxy.ts` route guard; `requireUser` / `requirePermission`; `RequirePermission` display guard                                                 | ✅         |
| 6   | Route groups: `(app)` with shell, `(auth)` sign-in + not-invited pages                                                                         | ✅         |
| 7   | Sign-in screen (Lakshved brand), Google button, dev login form, error messages                                                                 | ✅         |
| 8   | Profile: photo upload (sharp → 256px WebP, FileStore), name, daily goal, theme saved and synced to new devices, sign out / sign out everywhere | ✅         |
| 9   | Admin People: invite / remove invites, change roles (no self-demotion)                                                                         | ✅         |
| 10  | Top bar avatar + real name in greeting; Admin nav hidden for learners                                                                          | ✅         |
| 11  | Docker, devcontainer and CI updated (migrations, placeholders)                                                                                 | ✅         |
| 12  | Google OAuth client (founder creates it, see README)                                                                                           | ⬜ founder |

Not done on purpose: tables for attempts, notes, plans (added in their own batches); pgvector (RAG batch, last).
