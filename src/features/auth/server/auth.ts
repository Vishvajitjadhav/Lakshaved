import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/lib/db";
import { devLoginEnabled, env, googleEnabled } from "@/lib/env";
import { initialRole, maySignUp, normalizeEmail } from "../domain/access";

/** Better Auth: Google sign-in, sessions in Postgres, invite-only sign-up (ADR-0013). */
export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  database: prismaAdapter(db, { provider: "postgresql" }),
  socialProviders: googleEnabled
    ? { google: { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET } }
    : {},
  emailAndPassword: { enabled: devLoginEnabled, autoSignIn: true },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "learner", input: false },
    },
  },
  session: { expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24 },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const email = normalizeEmail(user.email);
          const invite = await db.invite.findUnique({ where: { email } });
          if (!maySignUp(email, env.ADMIN_EMAILS, invite ? [email] : [])) {
            // `code` makes Better Auth redirect Google sign-ins to /sign-in?error=NOT_INVITED.
            throw new APIError("FORBIDDEN", { code: "NOT_INVITED", message: "not_invited" });
          }
          return { data: { ...user, email, role: initialRole(email, env.ADMIN_EMAILS) } };
        },
        after: async (user) => {
          await db.invite.updateMany({
            where: { email: normalizeEmail(user.email), usedAt: null },
            data: { usedAt: new Date() },
          });
        },
      },
    },
  },
  plugins: [nextCookies()],
});
