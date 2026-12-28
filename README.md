# Lakshved

Structured, test-driven upskilling for engineers. First roadmap: **AI Engineer (12 → 15 LPA, built to the 20 LPA bar)**.
Brand and screens: [docs/design/Lakshved-UI.pdf](docs/design/Lakshved-UI.pdf). Daily 20–30 minute MCQ tests, weak-topic feedback with references, notes, revision and AI interview prep.

- Vision → [docs/product/vision.md](docs/product/vision.md)
- Decisions → [docs/adr/](docs/adr/README.md)
- Plan & status → [docs/plans/000-master-plan.md](docs/plans/000-master-plan.md)

## Setup on a new machine

Requires **Node 22** (`nvm use` reads `.nvmrc`) and Git. Docker is optional.

```bash
git clone https://github.com/Vishvajitjadhav/Lakshaved.git
```

```bash
cd Lakshaved
```

```bash
npm install
```

```bash
cp .env.example .env
```

(Windows PowerShell: `Copy-Item .env.example .env`)

```bash
npm run dev
```

Open **http://localhost:3000**. Edits reload instantly.

### With Docker (identical environment everywhere)

```bash
docker compose up
```

App on http://localhost:3000 (hot reload), Postgres on `localhost:5432`.

### GitHub Codespaces

Open the repo in a Codespace. `.devcontainer/` installs dependencies, creates `.env` and starts the dev server on forwarded port 3000.

## Scripts

| Command                           | Does                                               |
| --------------------------------- | -------------------------------------------------- |
| `npm run dev`                     | Dev server with hot reload                         |
| `npm run check`                   | Typecheck + lint + tests (run before every commit) |
| `npm test` / `npm run test:watch` | Vitest                                             |
| `npm run build` / `npm start`     | Production build / serve                           |
| `npm run format`                  | Prettier                                           |

## Project layout

```
content/        roadmaps + question banks (YAML)
docs/           product, architecture, design, adr, plans, reports
src/app/        routes
src/features/   feature modules (domain / server / components)
src/components/ shared UI primitives + layout
.claude/skills/ Claude workflows: feature, frontend, testing, content, adr
```
