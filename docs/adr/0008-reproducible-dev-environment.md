# ADR-0008: Reproducible dev environment

- Status: Accepted
- Date: 2026-12-28

## Context

Development happens on two laptops (office and personal, Windows) and possibly Codespaces.

## Decision

- Everything needed to run lives in the repo; the only local-only file is `.env` (from `.env.example`).
- Node version pinned in `.nvmrc` and `package.json#engines`; dependencies locked by `package-lock.json` (use `npm ci`).
- `docker compose up` runs app (hot reload, polling for Windows mounts) + Postgres 17.
- `.devcontainer/` gives Codespaces the same setup with port 3000 forwarded.
- `.gitattributes` forces LF line endings.

## Consequences

Native `npm run dev` stays the fastest loop; Docker guarantees parity when something differs.
