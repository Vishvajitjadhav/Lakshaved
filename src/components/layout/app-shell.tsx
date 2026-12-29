import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Avatar } from "@/components/ui/avatar";
import { getCurrentUser } from "@/features/auth/server/session";
import { MobileNav } from "./mobile-nav";
import { NavLinks, SidebarNav } from "./sidebar-nav";
import { SidebarToggle } from "./sidebar-toggle";
import { ThemeSync } from "./theme-toggle";
import { TopBar } from "./top-bar";

/** Continuous white top bar, white collapsible sidebar, grey work area (ADR-0014). User parts stream in (Cache Components). */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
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
          <Suspense fallback={<span className="bg-panel size-10 rounded-full" aria-hidden />}>
            <AccountButton />
          </Suspense>
        }
      />
      <div className="flex flex-1">
        <aside className="bg-chrome border-border collapsed:w-[4.75rem] sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 flex-col border-r p-3 pt-5 transition-[width] lg:flex">
          <Suspense fallback={<NavLinks pathname={null} />}>
            <UserSidebarNav />
          </Suspense>
          <div className="mt-auto">
            <SidebarToggle />
          </div>
        </aside>
        <main className="bg-ground min-w-0 flex-1">
          <div className="mx-auto w-full max-w-[90rem] px-4 py-8 md:px-8 md:py-10">{children}</div>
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
      <Link href="/profile" aria-label="Your profile" className="rounded-full">
        <Avatar name={user.name} image={user.image} size={40} />
      </Link>
    </>
  );
}
