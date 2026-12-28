import "server-only";
import { requirePermission } from "@/features/auth/server/session";
import { db } from "@/lib/db";

/** People and pending invites for the admin screen. Admin only. */
export async function getPeople() {
  const admin = await requirePermission("people:invite");
  const [users, invites] = await Promise.all([
    db.user.findMany({
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, email: true, image: true, role: true, createdAt: true },
    }),
    db.invite.findMany({ where: { usedAt: null }, orderBy: { createdAt: "desc" } }),
  ]);
  return { adminId: admin.id, users, invites };
}
