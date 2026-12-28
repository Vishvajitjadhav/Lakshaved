import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./logo";
import { SidebarNav } from "./sidebar-nav";
import { TopBar } from "./top-bar";

/** Graphite sidebar + tangerine top bar + grey ground (ADR-0010). */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full">
      <aside className="bg-sidebar text-sidebar-ink sticky top-0 hidden h-dvh w-60 shrink-0 space-y-10 p-4 pt-6 lg:block">
        <Link href="/" className="block px-2" aria-label="Lakshved home">
          <Logo />
        </Link>
        <SidebarNav />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Streak/level come from the progress feature in Batch 4; placeholders until then. */}
        <TopBar streakDays={0} level={1} initial="V" />
        <main className="mx-auto w-full max-w-[90rem] flex-1 px-4 py-8 md:px-6 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
