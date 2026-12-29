// Runs database migrations during a Vercel build (see docs/guides/deploy.md).
// Production: always. Preview: only with MIGRATE_PREVIEW=true, i.e. once each preview has its own
// Neon branch; otherwise a PR's migration would change the production database before it is merged.
import { execSync } from "node:child_process";

const target = process.env.VERCEL_ENV ?? "local";
if (target === "production" || process.env.MIGRATE_PREVIEW === "true") {
  console.log(`Running prisma migrate deploy (VERCEL_ENV=${target})`);
  execSync("npx prisma migrate deploy", { stdio: "inherit" });
} else {
  console.log(`Skipping migrations (VERCEL_ENV=${target}, MIGRATE_PREVIEW not set)`);
}
