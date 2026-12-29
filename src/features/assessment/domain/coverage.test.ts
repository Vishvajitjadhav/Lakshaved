import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import type { Skill } from "@/features/roadmap";
import { validQuestion } from "./__fixtures__/question";
import { bankCoverage, uniqueSkills } from "./coverage";
import type { BankQuestion } from "./question";
import { assessmentSettingsSchema, type AssessmentSettings } from "./settings";

const settings: AssessmentSettings = {
  bankDepth: 3,
  levels: {
    emerging: { questions: 15, minutes: 20 },
    proficient: { questions: 15, minutes: 25 },
    advanced: { questions: 20, minutes: 30 },
  },
};

const os: Skill = {
  id: "os",
  title: "Operating systems",
  why: "Interview basics.",
  levels: {
    emerging: { papers: 2, topics: ["processes vs threads", "memory basics"] },
    proficient: { papers: 2, topics: ["deadlocks", "paging", "IPC", "thrashing"] },
    advanced: { papers: 2, topics: ["file systems"] },
  },
};

const q = (topic: string, level: BankQuestion["level"] = "emerging", n = 1): BankQuestion[] =>
  Array.from({ length: n }, (_, i) => ({
    ...validQuestion(),
    id: `${topic}-${i}`,
    topic,
    subject: "os",
    level,
  }));

describe("content/assessment.yaml", () => {
  it("matches the schema", () => {
    const file = parse(
      readFileSync(path.join(process.cwd(), "content", "assessment.yaml"), "utf8"),
    );
    expect(assessmentSettingsSchema.safeParse(file).error?.issues ?? []).toEqual([]);
  });
});

describe("bankCoverage", () => {
  it("is empty but has targets when there are no questions", () => {
    const [s] = bankCoverage([os], [], settings);
    expect(s?.levels.map((l) => [l.level, l.count, l.target, l.shortTopics])).toEqual([
      ["emerging", 0, 45, 2],
      ["proficient", 0, 45, 4],
      ["advanced", 0, 60, 1],
    ]);
  });

  it("splits the level target evenly across topics, rounding up", () => {
    const [s] = bankCoverage([os], [], settings);
    expect(s?.levels[0]?.topics.map((t) => t.target)).toEqual([23, 23]);
    expect(s?.levels[1]?.topics.map((t) => t.target)).toEqual([12, 12, 12, 12]);
  });

  it("counts questions per topic and flags short topics", () => {
    const questions = [
      ...q("processes-vs-threads", "emerging", 23),
      ...q("memory-basics", "emerging", 5),
    ];
    const em = bankCoverage([os], questions, settings)[0]?.levels[0];
    expect(em?.count).toBe(28);
    expect(em?.topics.map((t) => [t.id, t.count])).toEqual([
      ["processes-vs-threads", 23],
      ["memory-basics", 5],
    ]);
    expect(em?.shortTopics).toBe(1);
  });

  it("keeps levels apart and ignores other subjects", () => {
    const other = { ...q("deadlocks", "proficient")[0]!, subject: "dbms" };
    const levels = bankCoverage([os], [...q("deadlocks", "proficient", 2), other], settings)[0]
      ?.levels;
    expect(levels?.map((l) => l.count)).toEqual([0, 2, 0]);
  });

  it("follows the settings file", () => {
    const [s] = bankCoverage([os], [], { ...settings, bankDepth: 2 });
    expect(s?.levels[0]?.target).toBe(30);
  });
});

describe("uniqueSkills", () => {
  it("keeps the first copy of a subject shared by two roadmaps", () => {
    const dsa = { ...os, id: "dsa", title: "DSA" };
    expect(
      uniqueSkills([{ skills: [os, dsa] }, { skills: [{ ...os, title: "copy" }] }]).map(
        (s) => s.title,
      ),
    ).toEqual(["Operating systems", "DSA"]);
  });
});
