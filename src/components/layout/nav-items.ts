import {
  BookOpen,
  Code2,
  LayoutGrid,
  ListChecks,
  MessageSquare,
  SlidersHorizontal,
  Target,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon; adminOnly?: boolean };

/** Main navigation, in the order of the design. */
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/plan", label: "My plan", icon: Target },
  { href: "/subjects", label: "Subjects", icon: BookOpen },
  { href: "/dsa", label: "DSA", icon: Code2 },
  { href: "/tests", label: "Tests", icon: ListChecks },
  { href: "/ask", label: "Ask my notes", icon: MessageSquare },
  { href: "/admin", label: "Admin", icon: SlidersHorizontal, adminOnly: true },
];

/** True when `pathname` is inside the nav item's section. */
export function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
