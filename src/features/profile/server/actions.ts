"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import sharp from "sharp";
import { auth } from "@/features/auth/server/auth";
import { requirePermission } from "@/features/auth/server/session";
import { db } from "@/lib/db";
import { fileStore } from "@/lib/storage";
import { AVATAR, avatarProblem, profileSchema } from "../domain/profile";

export type ActionState = { ok: boolean; message: string; fieldErrors?: Record<string, string[]> };

/** Saves name, daily goal and theme for the signed-in user. */
export async function updateProfile(_prev: ActionState, form: FormData): Promise<ActionState> {
  const user = await requirePermission("profile:editOwn");
  const parsed = profileSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the fields below.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }
  await db.user.update({ where: { id: user.id }, data: parsed.data });
  revalidatePath("/", "layout");
  return { ok: true, message: "Profile saved." };
}

/** Resizes the uploaded photo to a 256×256 WebP and stores it. Replaces the previous upload. */
export async function uploadAvatar(_prev: ActionState, form: FormData): Promise<ActionState> {
  const user = await requirePermission("profile:editOwn");
  const file = form.get("avatar");
  if (!(file instanceof File)) return { ok: false, message: "Choose an image first." };
  const problem = avatarProblem(file);
  if (problem) return { ok: false, message: problem };

  let webp: Buffer;
  try {
    webp = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate() // respect phone camera orientation
      .resize(AVATAR.size, AVATAR.size, { fit: "cover" })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    return { ok: false, message: "That file could not be read as an image." };
  }

  const url = await fileStore.save(`avatars/${user.id}-${randomUUID()}.webp`, webp, "image/webp");
  if (user.image) await fileStore.remove(user.image);
  await db.user.update({ where: { id: user.id }, data: { image: url } });
  revalidatePath("/", "layout");
  return { ok: true, message: "Photo updated." };
}

/** Removes the uploaded photo; the initials placeholder shows instead. */
export async function removeAvatar(): Promise<ActionState> {
  const user = await requirePermission("profile:editOwn");
  if (user.image) await fileStore.remove(user.image);
  await db.user.update({ where: { id: user.id }, data: { image: null } });
  revalidatePath("/", "layout");
  return { ok: true, message: "Photo removed." };
}

/** Signs the user out on every device. */
export async function signOutEverywhere(): Promise<ActionState> {
  await requirePermission("profile:editOwn");
  await auth.api.revokeSessions({ headers: await headers() });
  return { ok: true, message: "Signed out everywhere." };
}
