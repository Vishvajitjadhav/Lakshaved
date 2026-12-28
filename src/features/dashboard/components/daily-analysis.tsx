"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { weekSummary } from "../domain/rules";
import type { DayStat } from "../domain/types";

type Metric = "minutes" | "correct";

type Props = { week: DayStat[]; goal: number; problemsRevised: number };

/** Single-series bar chart of the last 7 days; today is the brand-coloured bar. */
export function DailyAnalysis({ week, goal, problemsRevised }: Props) {
  const [metric, setMetric] = useState<Metric>("minutes");
  const value = (d: DayStat) => (metric === "minutes" ? d.minutes : d.correct);
  const max = Math.max(1, ...week.map(value));
  const today = week.at(-1);
  const summary = weekSummary(week, goal);

  return (
    <Card className="space-y-5 md:p-7">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="mr-auto text-2xl font-semibold">My daily analysis</h2>
        <div role="group" aria-label="Chart metric" className="bg-panel rounded-control flex p-1">
          {(["minutes", "correct"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={metric === m}
              onClick={() => setMetric(m)}
              className={cn(
                "rounded-control h-10 px-4 font-semibold",
                metric === m ? "bg-primary text-primary-ink" : "text-ink",
              )}
            >
              {m === "minutes" ? "Minutes" : "Correct answers"}
            </button>
          ))}
        </div>
      </div>
      <p className="text-lg">
        <strong>{summary.headline}</strong> {summary.detail}
      </p>

      <div className="grid h-52 grid-cols-7 items-end gap-3 md:gap-6" aria-hidden>
        {week.map((d, i) => {
          const v = value(d);
          const isToday = i === week.length - 1;
          return (
            <div
              key={d.label}
              className="group relative flex h-full flex-col items-center justify-end gap-2"
            >
              <span className="text-sm font-semibold">{v}</span>
              <div
                className={cn("w-full max-w-14 rounded-t-[4px]", isToday ? "bg-brand" : "bg-panel")}
                style={{ height: `${Math.max(2, (v / max) * 75)}%` }}
              />
              <span className="bg-primary text-primary-ink pointer-events-none absolute -top-8 hidden rounded-md px-2 py-1 text-xs whitespace-nowrap group-hover:block">
                {d.label}: {v} {metric === "minutes" ? "min" : `of ${d.answered} right`}
              </span>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-7 gap-3 md:gap-6" aria-hidden>
        {week.map((d, i) => (
          <span
            key={d.label}
            className={cn(
              "text-center text-sm",
              i === week.length - 1 ? "font-semibold" : "text-muted",
            )}
          >
            {i === week.length - 1 ? d.label : d.label.slice(0, 3)}
          </span>
        ))}
      </div>
      <table className="sr-only">
        <caption>{metric === "minutes" ? "Minutes studied" : "Correct answers"} per day</caption>
        <tbody>
          {week.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{value(d)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="border-border grid grid-cols-3 gap-4 border-t pt-5">
        {[
          [`${today?.minutes ?? 0} of ${goal}`, "minutes today"],
          [`${today?.correct ?? 0} of ${today?.answered ?? 0}`, "answers right today"],
          [`${problemsRevised}`, "problems revised"],
        ].map(([v, label]) => (
          <div key={label}>
            <dd className="font-display text-2xl font-semibold">{v}</dd>
            <dt className="text-muted">{label}</dt>
          </div>
        ))}
      </dl>
    </Card>
  );
}
