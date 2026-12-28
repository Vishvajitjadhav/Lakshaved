import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { roadmapSchema } from "./schema";
import { roadmapStats } from "./stats";

const dir = path.join(process.cwd(), "content", "roadmaps");

describe("roadmap content", () => {
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".yaml"))) {
    it(`${file} matches the schema`, () => {
      const result = roadmapSchema.safeParse(parse(readFileSync(path.join(dir, file), "utf8")));
      expect(result.error?.issues ?? []).toEqual([]);
    });
  }

  it("rejects duplicate skill ids", () => {
    const level = { tests: 1, topics: ["x1"] };
    const skill = {
      id: "a",
      title: "A1",
      why: "because",
      levels: { emerging: level, proficient: level, advanced: level },
    };
    const bad = {
      id: "r",
      title: "R",
      goal: "g",
      audience: "a",
      passMarks: { emerging: 70, proficient: 75, advanced: 80 },
      testMinutes: { min: 20, max: 30 },
      groups: [{ id: "g", title: "G", skills: [skill, skill] }],
    };
    expect(roadmapSchema.safeParse(bad).success).toBe(false);
  });
});

describe("roadmapStats", () => {
  it("counts the AI Engineer roadmap", () => {
    const r = roadmapSchema.parse(parse(readFileSync(path.join(dir, "ai-engineer.yaml"), "utf8")));
    expect(roadmapStats(r)).toMatchObject({ groups: 3, skills: 15 });
  });
});
