import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { db } from "@/lib/db";
import { can, type Permission, type Role } from "../domain/access";
import { auth } from "./auth";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: Role;
  dailyGoalMinutes: number;
  theme: "system" | "light" | "dark";
};

/**
 * The signed-in user, or null. Reads the session cookie, so callers must sit inside <Suspense>
 * (Cache Components). Deduplicated per request with React cache().
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  await connection(); // request-time only: Better Auth uses random values while it sets up
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  return db.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
      dailyGoalMinutes: true,
      theme: true,
    },
  });
});

/** Use at the top of every Server Action and protected page. Redirects when signed out. */
export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");
  return user;
}

/** Like requireUser, and also checks a permission. Throws for a signed-in user without it. */
export async function requirePermission(permission: Permission): Promise<CurrentUser> {
  const user = await requireUser();
  if (!can(user.role, permission)) throw new Error("Forbidden");
  return user;
}
