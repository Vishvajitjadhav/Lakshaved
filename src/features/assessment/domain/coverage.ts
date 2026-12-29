import { LEVELS, topicId, type Level, type Skill } from "@/features/roadmap";
import type { BankQuestion } from "./question";
import type { AssessmentSettings } from "./settings";

export type TopicCoverage = { id: string; title: string; count: number; target: number };

export type LevelCoverage = {
  level: Level;
  count: number;
  /** Questions the level should hold: one paper × bank depth. */
  target: number;
  topics: TopicCoverage[];
  /** Topics below their share of the target, i.e. "needs more questions". */
  shortTopics: number;
};

export type SubjectCoverage = { id: string; title: string; levels: LevelCoverage[] };

/**
 * How full each subject's bank is, per level and topic. Pure.
 * A topic's target is its even share of the level target, rounded up.
 */
export function bankCoverage(
  skills: readonly Skill[],
  questions: readonly BankQuestion[],
  settings: AssessmentSettings,
): SubjectCoverage[] {
  const counts = new Map<string, number>();
  for (const q of questions) {
    const key = `${q.subject}/${q.level}/${q.topic}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return skills.map((skill) => ({
    id: skill.id,
    title: skill.title,
    levels: LEVELS.map((level) => {
      const target = settings.levels[level].questions * settings.bankDepth;
      const titles = skill.levels[level].topics;
      const perTopic = Math.ceil(target / titles.length);
      const topics = titles.map((title) => {
        const id = topicId(title);
        return {
          id,
          title,
          count: counts.get(`${skill.id}/${level}/${id}`) ?? 0,
          target: perTopic,
        };
      });
      return {
        level,
        count: topics.reduce((n, t) => n + t.count, 0),
        target,
        topics,
        shortTopics: topics.filter((t) => t.count < t.target).length,
      };
    }),
  }));
}

/** Every distinct subject across roadmaps, in first-seen order (core subjects first). */
export function uniqueSkills(groups: readonly { skills: readonly Skill[] }[]): Skill[] {
  const seen = new Map<string, Skill>();
  for (const s of groups.flatMap((g) => g.skills)) if (!seen.has(s.id)) seen.set(s.id, s);
  return [...seen.values()];
}
