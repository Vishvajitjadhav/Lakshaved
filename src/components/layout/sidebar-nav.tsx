"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { isActive, visibleNavItems } from "./nav-items";

type NavProps = { onNavigate?: () => void; isAdmin?: boolean };

/** Vertical nav for the sidebar and the mobile drawer. Labels hide when the sidebar is collapsed. */
export function SidebarNav(props: NavProps) {
  return <NavLinks {...props} pathname={usePathname()} />;
}

/**
 * The same links without reading the URL: the prerendered fallback, so dynamic routes
 * (e.g. /admin/questions/[subject]/[level]) don't need the pathname before streaming.
 */
export function NavLinks({
  onNavigate,
  isAdmin = false,
  pathname,
}: NavProps & { pathname: string | null }) {
  return (
    <nav aria-label="Main">
      <ul className="space-y-1">
        {visibleNavItems(isAdmin).map(({ href, label, icon: Icon }) => {
          const active = pathname !== null && isActive(href, pathname);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                title={label}
                className={cn(
                  "rounded-control collapsed:justify-center collapsed:px-0 flex h-11 items-center gap-3 px-3 font-medium transition",
                  active ? "bg-brand-soft text-ink font-semibold" : "text-ink hover:bg-ground",
                )}
              >
                <Icon
                  className={cn("size-5 shrink-0", active ? "text-brand" : "text-muted")}
                  aria-hidden
                />
                <span className="collapsed:sr-only">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
