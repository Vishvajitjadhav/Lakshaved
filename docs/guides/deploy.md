# Deploy Lakshved (Vercel + Neon + Google sign-in)

One-time setup, about an hour. Everything here is on free plans (ADR-0012). Do the steps in order; each ends with a check.

**You need:** the GitHub account that owns the repo, a Google account (for Google Cloud), and Node 22 on your laptop (only to generate a secret).

| Piece        | What it does                                                       | Where                    |
| ------------ | ------------------------------------------------------------------ | ------------------------ |
| Vercel       | Builds and hosts the app; production from `main`, a preview per PR | vercel.com               |
| Neon         | Postgres database (users, sessions, invites, later attempts)       | added from inside Vercel |
| Vercel Blob  | Profile photos                                                     | added from inside Vercel |
| Google Cloud | "Continue with Google", the only sign-in in production             | console.cloud.google.com |

---

## 1. Create the Vercel project

1. Sign in at [vercel.com](https://vercel.com) with GitHub (Hobby plan).
2. **Add New → Project → Import** `Vishvajitjadhav/Lakshaved`. Allow Vercel access to that repo when GitHub asks.
3. Framework: **Next.js** (detected). Leave Build Command and Output as they are: Vercel runs our `vercel-build` script on its own (`prisma generate` → migrations → `next build`).
4. Click **Deploy**. **This first build fails** with a missing `DATABASE_URL`. That's expected: the database comes next.
5. **Settings → Build and Deployment → Node.js Version: 22.x.**

✅ Check: the project exists and you can see its URL, e.g. `lakshaved.vercel.app` (rename under **Settings → Domains** if you want, e.g. `lakshved.vercel.app`). Write down the final URL; below it's called `https://<APP>`.

## 2. Add the database (Neon)

1. In the project: **Storage → Create Database → Neon (Serverless Postgres) → Continue.**
2. Region: **Asia Pacific (Singapore)** (closest to India). Plan: **Free**. Name: `lakshved`.
3. Connect it to the project for **Production, Preview and Development**.
4. If you see the option **"Create a database branch for each Preview deployment"**, turn it **on** (previews then get their own copy of the database and can never change production).
5. **Settings → Functions → Function Region → Singapore (sin1)**, the same place as the database, so every query is fast.

✅ Check: **Settings → Environment Variables** now lists `DATABASE_URL` (pooled, used by the app) and `DATABASE_URL_UNPOOLED` (direct, used for migrations).

## 3. Add file storage (Vercel Blob)

1. **Storage → Create → Blob**, name `lakshved-uploads`, connect to **Production and Preview**.

✅ Check: `BLOB_READ_WRITE_TOKEN` appears in Environment Variables.

## 4. Set up Google sign-in

1. Open [console.cloud.google.com](https://console.cloud.google.com) → project picker → **New project** → name `Lakshved` → Create, and select it.
2. **APIs & Services → OAuth consent screen** (newer UI: **Google Auth Platform → Get started**):
   - App name `Lakshved`, support email = your Gmail, audience **External**, contact email = your Gmail → Create.
   - **Audience → Publish app** (status "In production"). We only ask for name, email and photo, so Google needs no review. Lakshved itself stays invite-only.
     If you leave it in "Testing", only emails listed under **Test users** can sign in.
3. **Clients** (or **Credentials → Create credentials → OAuth client ID**) → type **Web application**, name `Lakshved web`:
   - **Authorized JavaScript origins:** `https://<APP>` and `http://localhost:3000`
   - **Authorized redirect URIs:** `https://<APP>/api/auth/callback/google` and `http://localhost:3000/api/auth/callback/google`
   - Create, then copy the **Client ID** and **Client secret**.

✅ Check: the client shows both origins and both redirect URIs, with no trailing slash.

## 5. Add the remaining environment variables

Generate a secret on your laptop (a new one, not your local `.env` value):

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

In Vercel **Settings → Environment Variables**, add:

| Key                    | Value                                                 | Environments        |
| ---------------------- | ----------------------------------------------------- | ------------------- |
| `BETTER_AUTH_SECRET`   | the generated secret                                  | Production, Preview |
| `BETTER_AUTH_URL`      | `https://<APP>`                                       | Production          |
| `NEXT_PUBLIC_APP_URL`  | `https://<APP>`                                       | Production          |
| `GOOGLE_CLIENT_ID`     | from step 4                                           | Production          |
| `GOOGLE_CLIENT_SECRET` | from step 4                                           | Production          |
| `ADMIN_EMAILS`         | your Gmail (comma-separate more admins)               | Production, Preview |
| `MIGRATE_PREVIEW`      | `true`, **only if** step 2.4 (preview branches) is on | Preview             |

Do **not** add `ALLOW_DEV_LOGIN`: the test login is always off in production.

✅ Check: all keys above are listed. Values are hidden after saving; that's normal.

## 6. Deploy

1. **Deployments →** the failed deployment **→ ⋯ → Redeploy**.
2. Watch the build log for:
   - `Running prisma migrate deploy (VERCEL_ENV=production)`
   - `All migrations have been successfully applied.`
   - `✓ Generating static pages`

✅ Check: the deployment is **Ready** and `https://<APP>` opens the sign-in page.

## 7. First sign-in

1. Open `https://<APP>` → **Continue with Google** with the `ADMIN_EMAILS` account. You land on the dashboard as admin.
2. **Admin → Question bank**: you should see 156 questions (Python, OS, OOPs Emerging).
3. **Admin → Invite people**: add a friend's Gmail. Only invited emails can create an account.
4. **Profile**: upload a photo (checks Blob).

✅ Done. Production is live.

---

## Day to day

- **Merge to `main` → production deploys** in 1–2 minutes. New migrations run automatically during the build.
- **Every PR → a preview URL** to check the build and pages. Google sign-in works only on the production URL (Google needs each exact URL), so sign in on production.
- **Question bank:** edit the YAML in `content/question-banks/`, merge, and it's live with that deploy.
- **Database browser:** Neon console (Vercel → Storage → your database → Open in Neon), or locally `npm run db:studio` with `DATABASE_URL` set to the Neon URL. Be careful: that's live data.

## If something goes wrong

| You see                                                                                   | Cause and fix                                                                                                                                                                                |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build: `DATABASE_URL ... Required` or `BETTER_AUTH_SECRET must be at least 32 characters` | A variable is missing in that environment (step 5). Add it and redeploy.                                                                                                                     |
| Build: `P1001: Can't reach database server`                                               | Neon not connected to this environment (step 2.3).                                                                                                                                           |
| Build: a migration fails                                                                  | Read the error in the log; production data is untouched when a migration fails. Fix the migration in a PR.                                                                                   |
| Google: `redirect_uri_mismatch`                                                           | The URL in step 4.3 doesn't match `https://<APP>` exactly (https, no trailing slash, same domain).                                                                                           |
| Google: "Access blocked: app has not completed verification" or not a test user           | Publish the consent screen (step 4.2), or add the email as a test user.                                                                                                                      |
| Sign-in page says you're not invited                                                      | Your email isn't in `ADMIN_EMAILS` and has no invite. Fix the variable and redeploy, or invite it from an admin account.                                                                     |
| Signed in but no Admin menu                                                               | The account existed before you added it to `ADMIN_EMAILS`; the role is set at first sign-in. Change it in Admin → People from another admin, or in the Neon console (`user.role = 'admin'`). |

## Costs (free plans)

Vercel Hobby (non-commercial), Neon Free (0.5 GB storage per project, compute hours per month, pauses when idle; it stops at the limit rather than billing), Blob free tier. When Lakshved starts charging, Vercel needs the Pro plan (ADR-0012).
