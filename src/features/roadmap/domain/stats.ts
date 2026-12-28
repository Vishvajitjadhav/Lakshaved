import { LEVELS, type Roadmap } from "./schema";

/** Pure summary numbers for a roadmap (no I/O). */
export function roadmapStats(roadmap: Roadmap) {
  const skills = roadmap.groups.flatMap((g) => g.skills);
  const papers = skills.reduce(
    (sum, s) => sum + LEVELS.reduce((n, l) => n + s.levels[l].papers, 0),
    0,
  );
  const topics = skills.reduce(
    (sum, s) => sum + LEVELS.reduce((n, l) => n + s.levels[l].topics.length, 0),
    0,
  );
  return { groups: roadmap.groups.length, skills: skills.length, papers, topics };
}
