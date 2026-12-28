"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { isActive, visibleNavItems } from "./nav-items";

/** Vertical nav for the graphite sidebar (and the mobile drawer). */
export function SidebarNav({
  onNavigate,
  isAdmin = false,
}: {
  onNavigate?: () => void;
  isAdmin?: boolean;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main">
      <ul className="space-y-1.5">
        {visibleNavItems(isAdmin).map(({ href, label, icon: Icon }) => {
          const active = isActive(href, pathname);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-control flex h-12 items-center gap-3 px-4 font-medium transition",
                  active ? "bg-brand text-brand-ink" : "text-sidebar-ink hover:bg-white/10",
                )}
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
