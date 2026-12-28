import { z } from "zod";
import { ROLES } from "@/features/auth/domain/access";

export const inviteSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
});

export const roleChangeSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(ROLES),
});

/** An admin may not demote themselves: it would lock them out of the admin screens. */
export function canChangeRole(actorId: string, targetId: string, newRole: (typeof ROLES)[number]) {
  return !(actorId === targetId && newRole !== "admin");
}
