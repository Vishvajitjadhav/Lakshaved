import { Search } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

type TopBarProps = { streakDays: number; level: number; initial: string };

/** Tangerine top bar (graphite with a tangerine underline in dark mode). */
export function TopBar({ streakDays, level, initial }: TopBarProps) {
  return (
    <header className="bg-topbar dark:border-brand sticky top-0 z-40 dark:border-b-2">
      <div className="flex h-[4.5rem] items-center gap-3 px-4 md:px-6">
        <MobileNav />
        <label className="rounded-control bg-surface flex h-12 w-full max-w-xl items-center gap-3 px-4">
          <Search className="text-muted size-4 shrink-0" aria-hidden />
          <span className="sr-only">Search</span>
          <input
            type="search"
            placeholder="Search notes, questions, problems"
            className="placeholder:text-muted w-full bg-transparent text-[0.9375rem] outline-none"
          />
        </label>
        <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-4">
          <span className="text-brand-ink dark:text-ink hidden font-semibold sm:inline">
            {streakDays}-day streak
          </span>
          <Chip tone="level" className="hidden sm:inline-flex">
            Level {level}
          </Chip>
          <ThemeToggle />
          <span
            aria-label="Your profile"
            className="bg-primary text-primary-ink font-display grid size-12 place-items-center rounded-full border-2 border-white text-xl font-semibold dark:border-transparent"
          >
            {initial}
          </span>
        </div>
      </div>
    </header>
  );
}
