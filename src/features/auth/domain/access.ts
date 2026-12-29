/** Roles and permissions (ADR-0013). Pure: no I/O, fully unit-tested. */
export const ROLES = ["learner", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

/** Role a new account starts with: admin if listed in ADMIN_EMAILS, otherwise learner. */
export function initialRole(email: string, adminEmails: readonly string[]): Role {
  return adminEmails.includes(normalizeEmail(email)) ? "admin" : "learner";
}

/** While invite-only, an email may sign up if it is an admin email or has an invite. */
export function maySignUp(
  email: string,
  adminEmails: readonly string[],
  invitedEmails: readonly string[],
): boolean {
  const e = normalizeEmail(email);
  return adminEmails.includes(e) || invitedEmails.includes(e);
}

const PERMISSIONS = {
  "content:manage": ["admin"],
  "tests:assign": ["admin"],
  "people:invite": ["admin"],
  "people:changeRole": ["admin"],
  "profile:editOwn": ["learner", "admin"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof PERMISSIONS;

/** Whether a role may perform an action. Checked on the server for every action. */
export function can(role: Role, permission: Permission): boolean {
  return (PERMISSIONS[permission] as readonly Role[]).includes(role);
}

/**
 * Where to go after sign-in. Only same-site paths: "/x" yes; "//host", "/\host", "https://…" no.
 * Anything else falls back to the dashboard.
 */
export function safeNextPath(next: unknown): string {
  if (typeof next !== "string" || !next.startsWith("/")) return "/";
  if (next.startsWith("//") || next.startsWith("/\\")) return "/";
  return next;
}
