import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import { listRoadmapIds, loadRoadmap } from "@/features/roadmap/server";
import type { Level } from "@/features/roadmap";
import { isBankFile, subjectTopics, validateBank, type BankFile } from "../domain/bank";
import { bankCoverage, uniqueSkills } from "../domain/coverage";
import type { BankQuestion } from "../domain/question";
import { assessmentSettingsSchema } from "../domain/settings";

const CONTENT = path.join(process.cwd(), "content");
const BANKS = path.join(CONTENT, "question-banks");

/** Every loadable file under content/question-banks, with a forward-slash path relative to it. */
async function readBankFiles(): Promise<BankFile[]> {
  const entries = await readdir(BANKS, { recursive: true, withFileTypes: true });
  return Promise.all(
    entries
      .filter((e) => e.isFile() && isBankFile(e.name))
      .map(async (e) => {
        const full = path.join(e.parentPath, e.name);
        const rel = path.relative(BANKS, full).split(path.sep).join("/");
        try {
          return { path: rel, data: parse(await readFile(full, "utf8")) as unknown };
        } catch (err) {
          // Broken YAML: hand it on as invalid data so it is reported with the rest.
          return { path: rel, data: { yamlError: String(err) } };
        }
      }),
  );
}

async function readBank() {
  const roadmaps = await Promise.all((await listRoadmapIds()).map(loadRoadmap));
  const settings = assessmentSettingsSchema.parse(
    parse(await readFile(path.join(CONTENT, "assessment.yaml"), "utf8")),
  );
  const skills = uniqueSkills(roadmaps.flatMap((r) => r.groups));
  const { questions, issues } = validateBank(await readBankFiles(), subjectTopics(roadmaps));
  return { settings, questions, issues, coverage: bankCoverage(skills, questions, settings) };
}

async function readBankCached() {
  "use cache"; // content ships with a deploy (ADR-0006)
  return readBank();
}

/**
 * The whole default bank: questions, problems found, and coverage per subject/level/topic.
 * In development files are re-read on every request, so an edited YAML file shows on refresh.
 * Never throws for bad questions: they are listed in `issues` (CI fails on them first).
 */
export const loadBank = process.env.NODE_ENV === "development" ? readBank : readBankCached;

export type Bank = Awaited<ReturnType<typeof readBank>>;

/** Valid default questions for one subject level (empty if none yet). Throws if that level has bad files. */
export async function loadQuestionBank(subject: string, level: Level): Promise<BankQuestion[]> {
  const { questions, issues } = await loadBank();
  const prefix = `${subject}/${level}/`;
  const mine = issues.filter((i) => i.startsWith(prefix));
  if (mine.length) throw new Error(`question bank ${subject}/${level}:\n${mine.join("\n")}`);
  return questions.filter((q) => q.subject === subject && q.level === level);
}
