import { LEVELS, type Roadmap } from "./schema";

/** Pure summary numbers for a roadmap (no I/O). */
export function roadmapStats(roadmap: Roadmap) {
  const skills = roadmap.groups.flatMap((g) => g.skills);
  const tests = skills.reduce(
    (sum, s) => sum + LEVELS.reduce((n, l) => n + s.levels[l].tests, 0),
    0,
  );
  return { groups: roadmap.groups.length, skills: skills.length, tests };
}
