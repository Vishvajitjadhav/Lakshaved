import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma 7 reads its settings here, not from schema.prisma (ADR-0012).
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "node --experimental-strip-types prisma/seed.ts" },
  datasource: {
    // A placeholder lets `prisma generate` run in CI without a database.
    url: process.env.DATABASE_URL ?? "postgresql://placeholder@localhost:5432/placeholder",
  },
});
