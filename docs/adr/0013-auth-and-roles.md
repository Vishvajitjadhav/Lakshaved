# ADR-0013: Sign-in, sessions and roles (IAM)

- Status: Accepted
- Date: 2026-12-28
- Refines: ADR-0002 (auth row)

## Decision

- **Better Auth** with **Google sign-in only** in production. Sessions are stored in Postgres; the cookie is httpOnly, secure and same-site. Session lasts 30 days, refreshed daily.
- **Invite-only:** a `databaseHooks.user.create.before` hook allows sign-up only for emails in `ADMIN_EMAILS` or the `invite` table. Others see “ask the admin”.
- **Roles:** `learner` (default) and `admin` (emails in `ADMIN_EMAILS` start as admin). Permissions live in `features/auth/domain/access.ts` (`can(role, permission)`), unit-tested.
- **Enforcement, in layers:**
  1. `src/proxy.ts`: no session cookie → `/sign-in` (fast, optimistic only).
  2. Every Server Action and protected query starts with `requireUser()` or `requirePermission()`.
  3. Every query is scoped to the signed-in user's id.
  4. UI hiding (Admin nav, `RequirePermission`) is for tidiness, never the only check.
- **Admins cannot change their own role**, so the app always keeps an admin.
- **Local testing:** `ALLOW_DEV_LOGIN=true` enables email + password sign-in, still invite-checked, and **never in production** (`devLoginEnabled` requires `NODE_ENV !== "production"`).
- With Cache Components, anything reading the session renders inside `<Suspense>`.

## Consequences

No passwords to store in production. Adding email links, an `owner` role or teams later is additive.
