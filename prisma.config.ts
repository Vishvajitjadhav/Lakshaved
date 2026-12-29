import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma 7 reads its settings here, not from schema.prisma (ADR-0012).
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "node --experimental-strip-types prisma/seed.ts" },
  datasource: {
    // CLI (migrations) prefers Neon's direct connection; the app uses the pooled DATABASE_URL (src/lib/db.ts).
    // A placeholder lets `prisma generate` run in CI without a database.
    url:
      process.env.DATABASE_URL_UNPOOLED ??
      process.env.DATABASE_URL ??
      "postgresql://placeholder@localhost:5432/placeholder",
  },
});
