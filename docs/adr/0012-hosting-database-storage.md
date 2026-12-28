# ADR-0012: Hosting, database and file storage

- Status: Accepted
- Date: 2026-12-28

## Context

Three users now, paying users later. Must cost nothing until then and never surprise-bill.

## Decision

- **Hosting:** Vercel, built from GitHub (preview per PR, production from `main`). Hobby while non-commercial; Pro (about $20/month) once we charge.
- **Database:** Postgres. Local: Docker `db` service (Postgres 17). Production: **Neon** free plan (1 GB, 100 compute hours/month, scales to zero; stops at limits, never bills on Free).
- **ORM:** Prisma 7: `prisma.config.ts`, `prisma-client` generator with output `src/generated/prisma` (git-ignored, generated in `postinstall`), `@prisma/adapter-pg` driver adapter. Client: `src/lib/db.ts`.
- **Tables are added in the batch that first needs them**, each with a migration in `prisma/migrations/`. No speculative tables.
- **File storage:** `src/lib/storage` `FileStore` interface. **Vercel Blob** when `BLOB_READ_WRITE_TOKEN` is set (free 1 GB); otherwise `public/uploads/` (git-ignored) for local dev, so no key is needed to develop.
- **Images** are resized on the server with `sharp` before saving (avatars: 256×256 WebP, a few KB).
- pgvector (for RAG) is added only in the RAG batch, which is last.

## Consequences

Free for well over the first hundred learners (estimates on the architecture page). Moving off Vercel or Neon later is plain Postgres + Next.js, so there's no lock-in beyond the Blob adapter, which sits behind `FileStore`.
