"use server";

import { revalidatePath } from "next/cache";
import { requirePermission } from "@/features/auth/server/session";
import { db } from "@/lib/db";
import { canChangeRole, inviteSchema, roleChangeSchema } from "../domain/invite";

export type PeopleState = { ok: boolean; message: string };

/** Adds an email to the invite list. */
export async function addInvite(_prev: PeopleState, form: FormData): Promise<PeopleState> {
  const admin = await requirePermission("people:invite");
  const parsed = inviteSchema.safeParse({ email: form.get("email") });
  if (!parsed.success)
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid email" };
  const { email } = parsed.data;
  if (await db.user.findUnique({ where: { email } }))
    return { ok: false, message: "That person already has an account." };
  await db.invite.upsert({
    where: { email },
    create: { email, invitedById: admin.id },
    update: {},
  });
  revalidatePath("/admin");
  return { ok: true, message: `Invited ${email}. They can now sign in with Google.` };
}

/** Removes an unused invite. */
export async function removeInvite(form: FormData): Promise<void> {
  await requirePermission("people:invite");
  const id = String(form.get("id") ?? "");
  await db.invite.deleteMany({ where: { id, usedAt: null } });
  revalidatePath("/admin");
}

/** Changes a user's role. Admins cannot demote themselves. */
export async function changeRole(form: FormData): Promise<void> {
  const admin = await requirePermission("people:changeRole");
  const parsed = roleChangeSchema.safeParse({ userId: form.get("userId"), role: form.get("role") });
  if (!parsed.success || !canChangeRole(admin.id, parsed.data.userId, parsed.data.role)) return;
  await db.user.update({ where: { id: parsed.data.userId }, data: { role: parsed.data.role } });
  revalidatePath("/admin");
}
