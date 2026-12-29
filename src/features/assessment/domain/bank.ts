import { LEVELS, levelSchema, topicId, type Level, type Roadmap } from "@/features/roadmap";
import { questionFileSchema, type BankQuestion } from "./question";

/** Topic ids per subject and level, taken from the roadmaps: { os: { emerging: ["processes-vs-threads", …] } }. */
export type SubjectTopics = Record<string, Record<Level, string[]>>;

/** A raw bank file: its path relative to content/question-banks (forward slashes) and parsed YAML. */
export type BankFile = { path: string; data: unknown };

export type BankResult = { questions: BankQuestion[]; issues: string[] };

/** Files starting with "_" (templates, drafts) are never loaded. */
export const isBankFile = (name: string) => name.endsWith(".yaml") && !name.startsWith("_");

/** Collects topic ids for every subject in the given roadmaps (core subjects repeat identically). */
export function subjectTopics(roadmaps: readonly Roadmap[]): SubjectTopics {
  const out: SubjectTopics = {};
  for (const skill of roadmaps.flatMap((r) => r.groups.flatMap((g) => g.skills)))
    out[skill.id] = Object.fromEntries(
      LEVELS.map((l) => [l, skill.levels[l].topics.map(topicId)]),
    ) as Record<Level, string[]>;
  return out;
}

/**
 * Validates bank files against the question schema and the roadmap syllabus.
 * Pure: returns every problem (with its file) instead of throwing, so CI shows them all at once.
 */
export function validateBank(files: readonly BankFile[], subjects: SubjectTopics): BankResult {
  const questions: BankQuestion[] = [];
  const issues: string[] = [];
  const seen = new Map<string, string>();

  for (const file of files) {
    const issue = (msg: string) => issues.push(`${file.path}: ${msg}`);
    const parts = file.path.split("/");
    const [subject, levelPart, name] = parts;
    if (parts.length !== 3 || !subject || !levelPart || !name) {
      issue("expected <subject>/<level>/<topic>.yaml");
      continue;
    }
    const level = levelSchema.safeParse(levelPart);
    if (!level.success) {
      issue(`unknown level "${levelPart}" (use ${LEVELS.join(", ")})`);
      continue;
    }
    const topics = subjects[subject]?.[level.data];
    if (!topics) {
      issue(`unknown subject "${subject}"`);
      continue;
    }
    const topic = name.replace(/\.yaml$/, "");
    if (!topics.includes(topic)) {
      issue(`topic "${topic}" is not in ${subject} ${level.data} (${topics.join(", ")})`);
      continue;
    }

    const parsed = questionFileSchema.safeParse(file.data);
    if (!parsed.success) {
      for (const i of parsed.error.issues) issue(`[${i.path.join(".")}] ${i.message}`);
      continue;
    }
    for (const q of parsed.data) {
      if (q.topic !== topic) issue(`${q.id}: topic "${q.topic}" should be "${topic}"`);
      const first = seen.get(q.id);
      if (first) issue(`${q.id}: duplicate id (first in ${first})`);
      else seen.set(q.id, file.path);
      questions.push({ ...q, subject, level: level.data });
    }
  }
  return { questions, issues };
}
