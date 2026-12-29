import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { validQuestion } from "./__fixtures__/question";
import { questionFileSchema, questionSchema } from "./question";

const template = parse(
  readFileSync(path.join(process.cwd(), "content", "question-banks", "_TEMPLATE.yaml"), "utf8"),
);

const issues = (q: unknown) =>
  questionSchema.safeParse(q).error?.issues.map((i) => i.message) ?? [];

describe("questionSchema", () => {
  it("accepts the authoring template", () => {
    expect(questionFileSchema.safeParse(template).error?.issues ?? []).toEqual([]);
  });

  it("accepts a valid question", () => {
    expect(issues(validQuestion())).toEqual([]);
  });

  it("rejects zero correct options", () => {
    const q = validQuestion();
    q.options[1]!.correct = undefined;
    expect(issues(q)).toContain("exactly one correct option needed, found 0");
  });

  it("rejects two correct options", () => {
    const q = validQuestion();
    q.options[0]!.correct = true;
    expect(issues(q)).toContain("exactly one correct option needed, found 2");
  });

  it("rejects three options", () => {
    const q = validQuestion();
    q.options.pop();
    expect(issues(q).length).toBeGreaterThan(0);
  });

  it("rejects duplicate option ids and texts", () => {
    const q = validQuestion();
    q.options[2] = { id: "a", text: "stack" };
    expect(issues(q)).toEqual(
      expect.arrayContaining(["option ids must be unique", "option texts must differ"]),
    );
  });

  it.each(["All of the above", "none of the above."])('rejects "%s"', (text) => {
    const q = validQuestion();
    q.options[3] = { id: "d", text };
    expect(issues(q)).toContain(`no "all/none of the above"`);
  });

  it("requires an explanation", () => {
    const q = { ...validQuestion(), explanation: undefined };
    expect(issues(q).length).toBeGreaterThan(0);
  });

  it("rejects a long explanation", () => {
    expect(issues({ ...validQuestion(), explanation: "x".repeat(601) }).length).toBeGreaterThan(0);
  });

  it("needs 1–2 references with real URLs", () => {
    expect(issues({ ...validQuestion(), references: [] }).length).toBeGreaterThan(0);
    const bad = { ...validQuestion(), references: [{ title: "Docs", url: "not a url" }] };
    expect(issues(bad).length).toBeGreaterThan(0);
  });

  it("rejects an unknown kind, difficulty 4 and non-kebab ids", () => {
    expect(issues({ ...validQuestion(), kind: "trivia" }).length).toBeGreaterThan(0);
    expect(issues({ ...validQuestion(), difficulty: 4 }).length).toBeGreaterThan(0);
    expect(issues({ ...validQuestion(), id: "OS_01" })).toContain("use kebab-case ids");
  });

  it("defaults tags to an empty list", () => {
    const q = { ...validQuestion(), tags: undefined };
    expect(questionSchema.parse(q).tags).toEqual([]);
  });
});

describe("questionFileSchema", () => {
  it("rejects an empty file", () => {
    expect(questionFileSchema.safeParse([]).success).toBe(false);
    expect(questionFileSchema.safeParse(null).success).toBe(false);
  });
});
