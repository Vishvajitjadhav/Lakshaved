# Lakshved

Structured, test-driven upskilling for engineers. First target: **AI engineer (12 → 15 LPA, built to the 20 LPA bar)**.
Daily 20–30 minute MCQ papers, weak-topic feedback with references, DSA revision, notes and AI interview prep.

- Vision → [docs/product/vision.md](docs/product/vision.md)
- Decisions → [docs/adr/](docs/adr/README.md)
- Plan & status → [docs/plans/000-master-plan.md](docs/plans/000-master-plan.md)
- Brand & screens → [docs/design/Lakshved-UI.pdf](docs/design/Lakshved-UI.pdf)
- Deploy (Vercel + Neon + Google) → [docs/guides/deploy.md](docs/guides/deploy.md)

## Setup on a new machine

Needs **Node 22** (`nvm use` reads `.nvmrc`), **Git** and **Docker Desktop** (for the database).

```bash
git clone https://github.com/Vishvajitjadhav/Lakshaved.git
cd Lakshaved
npm install
cp .env.example .env          # Windows PowerShell: copy .env.example .env
```

Edit `.env`: put your email in `ADMIN_EMAILS` and set `BETTER_AUTH_SECRET` to 32+ random characters.

```bash
docker compose up -d db       # starts Postgres on localhost:5432
npm run db:migrate            # creates the tables
npm run dev
```

Open **http://localhost:3000**. Edits reload instantly.

**Signing in locally:** with `ALLOW_DEV_LOGIN=true`, use the “Local test sign-in” form with your `ADMIN_EMAILS` address and any 8+ character password. To let a friend in, invite their email from **Admin → Invite people**.

### Google sign-in (one-time, about 5 minutes)

1. Go to [console.cloud.google.com](https://console.cloud.google.com) → create a project “Lakshved”.
2. **APIs & Services → OAuth consent screen**: External, app name Lakshved, your email. Add test users (you and your friends) while it’s in testing.
3. **Credentials → Create credentials → OAuth client ID → Web application.**
   - Authorized JavaScript origin: `http://localhost:3000` (later also your Vercel URL)
   - Authorized redirect URI: `http://localhost:3000/api/auth/callback/google` (later also `https://<your-app>.vercel.app/api/auth/callback/google`)
4. Copy the client ID and secret into `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env`, then restart `npm run dev`.

### Everything in Docker

```bash
docker compose up
```

App (hot reload, migrations run at start) on http://localhost:3000, Postgres on `localhost:5432`.

### GitHub Codespaces

Open the repo in a Codespace. `.devcontainer/` installs dependencies, creates `.env`, starts Postgres and runs migrations; the dev server starts on forwarded port 3000.

## Scripts

| Command                           | Does                                                               |
| --------------------------------- | ------------------------------------------------------------------ |
| `npm run dev`                     | Dev server with hot reload                                         |
| `npm run check`                   | Typecheck + lint + tests (run before every commit)                 |
| `npm test` / `npm run test:watch` | Vitest                                                             |
| `npm run build` / `npm start`     | Production build / serve                                           |
| `npm run db:migrate`              | Apply schema changes (creates a migration when the schema changed) |
| `npm run db:seed`                 | Add invites from `SEED_INVITES`                                    |
| `npm run db:studio`               | Browse the database                                                |
| `npm run format`                  | Prettier                                                           |

## Project layout

```
content/        subjects (core + targets) and question banks (YAML)
docs/           product, architecture, design, adr, plans, reports
prisma/         database schema and migrations
src/app/        routes: (app) signed-in area, (auth) sign-in pages, api/auth
src/features/   feature modules (domain / server / components)
src/components/ shared UI primitives + layout
src/lib/        db, env, storage
.claude/skills/ Claude workflows: feature, frontend, testing, content, adr
```
