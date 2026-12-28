// Seeds invites for local development. Run: npm run db:seed
import "dotenv/config";
import pg from "pg";

const emails = (process.env.SEED_INVITES ?? "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
for (const email of emails) {
  await client.query(
    `insert into invite (id, email, "createdAt") values (gen_random_uuid()::text, $1, now()) on conflict (email) do nothing`,
    [email],
  );
}
await client.end();
console.log(`Seeded ${emails.length} invite(s).`);
