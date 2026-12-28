import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Avatar } from "@/components/ui/avatar";
import { getCurrentUser } from "@/features/auth/server/session";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { SidebarNav } from "./sidebar-nav";
import { ThemeSync } from "./theme-toggle";
import { TopBar } from "./top-bar";

/** Graphite sidebar + tangerine top bar + grey ground (ADR-0010). User parts stream in (Cache Components). */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full">
      <aside className="bg-sidebar text-sidebar-ink sticky top-0 hidden h-dvh w-60 shrink-0 space-y-10 p-4 pt-6 lg:block">
        <Link href="/" className="block px-2" aria-label="Lakshved home">
          <Logo />
        </Link>
        <Suspense fallback={<SidebarNav />}>
          <UserSidebarNav />
        </Suspense>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Streak/level come from the progress feature in Batch 4; placeholders until then. */}
        <TopBar
          streakDays={0}
          level={1}
          menu={
            <Suspense fallback={<MobileNav />}>
              <UserMobileNav />
            </Suspense>
          }
          account={
            <Suspense fallback={<span className="bg-panel size-12 rounded-full" aria-hidden />}>
              <AccountButton />
            </Suspense>
          }
        />
        <main className="mx-auto w-full max-w-[90rem] flex-1 px-4 py-8 md:px-6 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}

async function UserSidebarNav() {
  const user = await getCurrentUser();
  return <SidebarNav isAdmin={user?.role === "admin"} />;
}

async function UserMobileNav() {
  const user = await getCurrentUser();
  return <MobileNav isAdmin={user?.role === "admin"} />;
}

async function AccountButton() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <>
      <ThemeSync saved={user.theme} />
      <Link
        href="/profile"
        aria-label="Your profile"
        className="rounded-full border-2 border-white dark:border-transparent"
      >
        <Avatar name={user.name} image={user.image} size={44} />
      </Link>
    </>
  );
}
