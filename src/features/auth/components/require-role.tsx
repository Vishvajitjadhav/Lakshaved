import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { can, type Permission } from "../domain/access";
import { requireUser } from "../server/session";

/**
 * Renders children only for users with `permission`; others see a calm notice.
 * Display guard only: Server Actions and queries still check on their own (ADR-0013).
 */
export async function RequirePermission({
  permission,
  children,
}: {
  permission: Permission;
  children: ReactNode;
}) {
  const user = await requireUser();
  if (can(user.role, permission)) return children;
  return (
    <Card className="max-w-xl space-y-2 md:p-8">
      <h2 className="text-2xl font-semibold">This page is for admins</h2>
      <p className="text-muted">
        Your account doesn’t have access here. Ask the admin if you need it.
      </p>
    </Card>
  );
}
