import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { roadmapFileSchema, coreFileSchema, type CoreFile } from "@/features/roadmap/domain/schema";
import { mergeRoadmap } from "@/features/roadmap/domain/merge";
import { isBankFile, subjectTopics, validateBank, type BankFile, type SubjectTopics } from "./bank";
import { validQuestion } from "./__fixtures__/question";

const content = path.join(process.cwd(), "content");
const banks = path.join(content, "question-banks");
const readYaml = (...p: string[]) => parse(readFileSync(path.join(content, ...p), "utf8"));
const yamlIn = (dir: string) => readdirSync(path.join(content, dir)).filter(isBankFile);

/** Every subject in every roadmap, as the server loader sees them. */
function realSubjects(): SubjectTopics {
  const cores: Record<string, CoreFile> = Object.fromEntries(
    yamlIn("core").map((f) => {
      const c = coreFileSchema.parse(readYaml("core", f));
      return [c.id, c];
    }),
  );
  return subjectTopics(
    yamlIn("roadmaps").map((f) =>
      mergeRoadmap(roadmapFileSchema.parse(readYaml("roadmaps", f)), cores),
    ),
  );
}

/** Every loadable bank file, found recursively so new subjects are covered automatically. */
function realBankFiles(): BankFile[] {
  return readdirSync(banks, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && isBankFile(e.name))
    .map((e) => {
      const rel = path.relative(banks, path.join(e.parentPath, e.name)).split(path.sep).join("/");
      return { path: rel, data: parse(readFileSync(path.join(banks, rel), "utf8")) };
    });
}

describe("content/question-banks", () => {
  const subjects = realSubjects();
  const files = realBankFiles();

  it("every bank file is valid, on a real topic, with unique ids", () => {
    expect(validateBank(files, subjects).issues).toEqual([]);
  });

  for (const file of files)
    it(`${file.path} is valid`, () => {
      expect(validateBank([file], subjects).issues).toEqual([]);
    });
});

const subjects: SubjectTopics = {
  os: {
    emerging: ["processes-vs-threads", "memory-basics"],
    proficient: ["deadlocks"],
    advanced: ["ipc"],
  },
};
const file = (p: string, data: unknown = [validQuestion()]): BankFile => ({ path: p, data });

describe("validateBank", () => {
  it("loads valid questions with subject and level", () => {
    const r = validateBank([file("os/emerging/processes-vs-threads.yaml")], subjects);
    expect(r.issues).toEqual([]);
    expect(r.questions).toHaveLength(1);
    expect(r.questions[0]).toMatchObject({
      subject: "os",
      level: "emerging",
      id: "os-em-threads-01",
    });
  });

  it.each([
    ["os/processes-vs-threads.yaml", "expected <subject>/<level>/<topic>.yaml"],
    ["os/expert/processes-vs-threads.yaml", 'unknown level "expert"'],
    ["dbms/emerging/processes-vs-threads.yaml", 'unknown subject "dbms"'],
    ["os/emerging/deadlocks.yaml", 'topic "deadlocks" is not in os emerging'],
  ])("rejects the path %s", (p, msg) => {
    const r = validateBank([file(p)], subjects);
    expect(r.issues).toHaveLength(1);
    expect(r.issues[0]).toContain(msg);
    expect(r.questions).toEqual([]);
  });

  it("rejects a question whose topic differs from its file", () => {
    const q = { ...validQuestion(), topic: "memory-basics" };
    const r = validateBank([file("os/emerging/processes-vs-threads.yaml", [q])], subjects);
    expect(r.issues).toEqual([
      'os/emerging/processes-vs-threads.yaml: os-em-threads-01: topic "memory-basics" should be "processes-vs-threads"',
    ]);
  });

  it("rejects duplicate ids across files", () => {
    const other = { ...validQuestion(), topic: "memory-basics" };
    const r = validateBank(
      [
        file("os/emerging/processes-vs-threads.yaml"),
        file("os/emerging/memory-basics.yaml", [other]),
      ],
      subjects,
    );
    expect(r.issues).toEqual([
      "os/emerging/memory-basics.yaml: os-em-threads-01: duplicate id (first in os/emerging/processes-vs-threads.yaml)",
    ]);
  });

  it("reports schema problems with the file and field", () => {
    const q = { ...validQuestion(), kind: "trivia" };
    const r = validateBank([file("os/emerging/processes-vs-threads.yaml", [q])], subjects);
    expect(r.issues[0]).toMatch(/^os\/emerging\/processes-vs-threads\.yaml: \[0\.kind\]/);
  });

  it("collects every problem, not just the first", () => {
    const r = validateBank(
      [file("os/expert/x.yaml"), file("os/emerging/processes-vs-threads.yaml", [])],
      subjects,
    );
    expect(r.issues).toHaveLength(2);
  });
});

describe("isBankFile", () => {
  it.each([
    ["deadlocks.yaml", true],
    ["_TEMPLATE.yaml", false],
    ["_draft-deadlocks.yaml", false],
    ["README.md", false],
  ])("%s → %s", (name, ok) => {
    expect(isBankFile(name)).toBe(ok);
  });
});

describe("subjectTopics", () => {
  it("turns roadmap topics into ids", () => {
    const s = realSubjects();
    expect(s.os?.emerging).toContain("user-vs-kernel-mode-and-system-calls");
    expect(s.oop?.emerging).toContain("solid-basics");
    expect(s.python?.emerging).toContain("functions-and-args-kwargs");
  });
});
