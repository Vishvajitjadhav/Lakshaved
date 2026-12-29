import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import { listRoadmapIds, loadRoadmap } from "@/features/roadmap/server";
import type { Level } from "@/features/roadmap";
import { isBankFile, subjectTopics, validateBank, type BankFile } from "../domain/bank";
import type { BankQuestion } from "../domain/question";

const BANKS = path.join(process.cwd(), "content", "question-banks");
const SLUG = /^[a-z0-9-]+$/;

async function readBankFiles(subject: string, level: Level): Promise<BankFile[]> {
  const dir = path.join(BANKS, subject, level);
  const names = await readdir(dir).catch(() => [] as string[]);
  return Promise.all(
    names.filter(isBankFile).map(async (name) => ({
      path: `${subject}/${level}/${name}`,
      data: parse(await readFile(path.join(dir, name), "utf8")),
    })),
  );
}

/**
 * Loads and validates the default (git) questions for one subject level. Empty if there is no bank yet.
 * Throws with every problem listed if a file is invalid (CI catches these first).
 */
export async function loadQuestionBank(subject: string, level: Level): Promise<BankQuestion[]> {
  "use cache"; // content changes only on deploy (ADR-0006)
  if (!SLUG.test(subject)) throw new Error(`invalid subject id: ${subject}`);
  const roadmaps = await Promise.all((await listRoadmapIds()).map(loadRoadmap));
  const { questions, issues } = validateBank(
    await readBankFiles(subject, level),
    subjectTopics(roadmaps),
  );
  if (issues.length) throw new Error(`question bank ${subject}/${level}:\n${issues.join("\n")}`);
  return questions;
}
