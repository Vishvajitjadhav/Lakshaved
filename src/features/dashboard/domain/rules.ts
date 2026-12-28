import type { DayStat } from "./types";

export type ReadinessTone = "success" | "neutral" | "brand";

/** Colour of a "How ready am I?" bar: ≥60% ready (green), 45–59% steady (grey), <45% needs work (tangerine). */
export function readinessTone(pct: number): ReadinessTone {
  if (pct >= 60) return "success";
  if (pct >= 45) return "neutral";
  return "brand";
}

export const READINESS_LABEL: Record<ReadinessTone, string> = {
  success: "ready",
  neutral: "getting there",
  brand: "needs work",
};

/** "5 h 45 min" style duration. */
export function formatMinutes(total: number) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

function joinWords(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

/**
 * Plain-language summary of the last 7 days (today is the last item and is still in progress,
 * so it never counts as missed or short). "Short" = studied, but at most half the goal.
 */
export function weekSummary(week: DayStat[], goal: number) {
  const total = week.reduce((s, d) => s + d.minutes, 0);
  const past = week.slice(0, -1);
  const reached = week.filter((d) => d.minutes >= goal).length;
  const missed = past.filter((d) => d.minutes === 0).map((d) => d.label);
  const short = past.filter((d) => d.minutes > 0 && d.minutes <= goal / 2).map((d) => d.label);

  const parts = [
    `You reached your ${goal} minutes on ${reached} ${reached === 1 ? "day" : "days"}.`,
  ];
  const gaps = [
    missed.length ? `You missed ${joinWords(missed)}` : "",
    short.length ? `${joinWords(short)} ${short.length === 1 ? "was" : "were"} short` : "",
  ].filter(Boolean);
  if (gaps.length) parts.push(`${gaps.join(", and ")}.`);
  return { headline: `${formatMinutes(total)} in the last 7 days.`, detail: parts.join(" ") };
}
