"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./logo";
import { SidebarNav } from "./sidebar-nav";

/** Below `lg` the sidebar becomes a drawer opened from the top bar. */
export function MobileNav({ isAdmin = false }: { isAdmin?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="rounded-control text-brand-ink dark:text-ink grid size-11 place-items-center hover:bg-black/10"
      >
        <Menu className="size-6" aria-hidden />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="bg-sidebar text-sidebar-ink w-72 space-y-8 p-5">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="rounded-control grid size-11 place-items-center hover:bg-white/10"
              >
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <SidebarNav isAdmin={isAdmin} onNavigate={() => setOpen(false)} />
          </div>
          <button
            type="button"
            aria-label="Close menu"
            className="flex-1 bg-black/40"
            onClick={() => setOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
