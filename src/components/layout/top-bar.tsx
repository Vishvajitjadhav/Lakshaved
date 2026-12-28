import { Search } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Chip } from "@/components/ui/chip";
import { Logo, LogoMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

type TopBarProps = { streakDays: number; level: number; menu: ReactNode; account: ReactNode };

/** One continuous white top bar; the logo sits above the sidebar and shrinks with it (ADR-0014). */
export function TopBar({ streakDays, level, menu, account }: TopBarProps) {
  return (
    <header className="bg-chrome border-border sticky top-0 z-40 flex h-16 items-center border-b">
      <div className="collapsed:lg:w-[4.75rem] collapsed:lg:justify-center flex shrink-0 items-center gap-2 pl-3 lg:w-60 lg:pl-0">
        {menu}
        <Link
          href="/"
          aria-label="Lakshved home"
          className="collapsed:lg:px-0 flex items-center lg:px-5"
        >
          <Logo className="collapsed:lg:hidden max-sm:hidden" />
          <LogoMark className="collapsed:lg:block hidden max-sm:block" />
        </Link>
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-3 px-3 md:px-6">
        <label className="rounded-control bg-ground flex h-11 w-full max-w-xl items-center gap-3 px-4">
          <Search className="text-muted size-4 shrink-0" aria-hidden />
          <span className="sr-only">Search</span>
          <input
            type="search"
            placeholder="Search notes, questions, problems"
            className="placeholder:text-muted w-full bg-transparent text-[0.9375rem] outline-none"
          />
        </label>
        <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-4">
          <span className="hidden font-semibold sm:inline">{streakDays}-day streak</span>
          <Chip tone="level" className="hidden sm:inline-flex">
            Level {level}
          </Chip>
          <ThemeToggle />
          {account}
        </div>
      </div>
    </header>
  );
}
