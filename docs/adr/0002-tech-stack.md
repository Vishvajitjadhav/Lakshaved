# ADR-0002: Tech stack

- Status: Accepted
- Date: 2026-12-28

## Context

Small team (1–3 devs), AI-heavy features, needs to run identically on Windows laptops and Codespaces, and later scale to paying users cheaply.

## Decision

| Concern          | Choice                                                         | Why                                                                                 |
| ---------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Runtime          | Node.js 22 LTS (`.nvmrc`)                                      | Stable LTS; pinned everywhere                                                       |
| Framework        | Next.js 16 (App Router, Turbopack, Cache Components), React 19 | Full-stack in one codebase; Server Components + Actions remove a separate API layer |
| Language         | TypeScript, `strict`                                           | Safety across UI, server and content                                                |     | Styling    | Tailwind CSS 4 + design tokens in CSS variables | Fast, consistent, themeable (ADR-0010)                |
| Icons            | lucide-react                                                   | Consistent line icons for the design's nav                                          |     | Validation | Zod 4                                           | One schema for forms, actions, content and LLM output |
| Database         | PostgreSQL 17 + Prisma ORM                                     | Relational data (attempts, progress); typed client; migrations                      |
| Auth             | Better Auth (email + Google, role field)                       | TS-first, self-hosted, works with Prisma                                            |
| LLM              | Vercel AI SDK with Groq / Gemini / OpenAI-compatible providers | Provider-agnostic, structured output, streaming (ADR-0007)                          |
| Content          | YAML in `content/`, validated by Zod                           | Reviewable in PRs (ADR-0006)                                                        |
| Tests            | Vitest + Testing Library; Playwright for E2E                   | ADR-0005                                                                            |
| Quality          | ESLint (next config), Prettier, GitHub Actions CI              | ADR-0009                                                                            |
| Dev env          | Docker Compose + devcontainer                                  | ADR-0008                                                                            |
| Hosting (later)  | Vercel + managed Postgres (Neon/Supabase)                      | Zero-ops for a small team                                                           |
| Payments (later) | Razorpay                                                       | India-first                                                                         |

## Consequences

One language end to end. Next.js 16 differs from older docs: read `node_modules/next/dist/docs/` before using an API. Adding a new library requires an ADR or an amendment here.
