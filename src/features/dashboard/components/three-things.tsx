import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { TaskKind, TodayTask } from "../domain/types";

const KIND_LABEL: Record<TaskKind, string> = { test: "Test", revise: "Revise", read: "Read" };

/** "Three things today": the day's plan. A done task turns mint. */
export function ThreeThings({ tasks }: { tasks: TodayTask[] }) {
  const done = tasks.filter((t) => t.done).length;
  return (
    <Card tone="panel" className="space-y-5 md:p-7">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="mr-auto text-[1.75rem] font-semibold">Three things today</h2>
        <span className="font-semibold">
          {done} of {tasks.length} done
        </span>
        <Link href="/plan" className={buttonClass("outline", "bg-transparent")}>
          I have more time today
        </Link>
        <Link href="/plan" className={buttonClass("outline", "bg-transparent")}>
          Go deep
        </Link>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {tasks.map((t) => (
          <li
            key={t.id}
            className={cn(
              "rounded-card flex flex-col gap-2 p-5",
              t.done ? "bg-success-soft" : "bg-surface",
            )}
          >
            <div className="flex justify-between text-sm font-semibold">
              <span>{t.done ? `${KIND_LABEL[t.kind]} · done` : KIND_LABEL[t.kind]}</span>
              <span>{t.minutes} min</span>
            </div>
            <h3 className="text-xl font-semibold">{t.title}</h3>
            <p className="text-muted flex-1">{t.detail}</p>
            <div className="mt-2 flex gap-2">
              <Link href={t.action.href} className={buttonClass("primary", "flex-1")}>
                {t.action.label}
              </Link>
              <button type="button" className={buttonClass("outline", "bg-transparent px-4")}>
                {t.done ? "Done" : "Mark done"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
