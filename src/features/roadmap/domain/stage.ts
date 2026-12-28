import { LEVELS, type Level } from "./schema";

export type StageState = "cleared" | "active" | "idle";

/**
 * State of each stage chip on the Subjects screen.
 * `cleared` = stages already cleared. The first uncleared stage is "active" once the subject is started;
 * a subject never attempted shows every stage as idle ("Not started").
 */
export function stageStates(cleared: readonly Level[], started = true): Record<Level, StageState> {
  const done = new Set(cleared);
  const current = started || done.size ? LEVELS.find((l) => !done.has(l)) : undefined;
  return Object.fromEntries(
    LEVELS.map((l) => [l, done.has(l) ? "cleared" : l === current ? "active" : "idle"]),
  ) as Record<Level, StageState>;
}

/** A stage is cleared after scoring ≥ passMark on `papersToClear` *different* papers. */
export function isStageCleared(
  bestScoreByPaper: Readonly<Record<string, number>>,
  passMark: number,
  papersToClear: number,
) {
  return Object.values(bestScoreByPaper).filter((s) => s >= passMark).length >= papersToClear;
}
