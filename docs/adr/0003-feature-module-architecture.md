# ADR-0003: Feature-module architecture

- Status: Accepted
- Date: 2026-12-28

## Context

Features (assessment, notes, interview prep) will grow independently. We want low coupling and easy reuse.

## Decision

- Code is organised by feature: `src/features/<name>/{domain,server,components}` + `index.ts` (client-safe API) + `server.ts` (server API).
- `domain/` is pure TypeScript — no React, no I/O, no framework imports. Business rules (scoring, level clearing, plan scheduling) live here.
- `server/` files start with `import "server-only"`.
- Other code imports a feature **only** via `@/features/<name>` or `@/features/<name>/server`. No deep imports across features.
- `src/app/` routes are thin: fetch via feature server API, render feature components.
- Shared, feature-agnostic UI goes to `src/components/ui`; shared utilities to `src/lib`.
- Reads: Server Components. Writes: Server Actions validated with Zod. Route Handlers only for streaming/webhooks.

## Consequences

Clear ownership and testable rules. A feature can later be extracted to a service if ever needed. Requires discipline on the public API files.
