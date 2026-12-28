import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { roadmapSchema } from "./schema";
import { roadmapStats } from "./stats";

const dir = path.join(process.cwd(), "content", "roadmaps");
const load = (file: string) =>
  roadmapSchema.parse(parse(readFileSync(path.join(dir, file), "utf8")));

describe("roadmap content", () => {
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".yaml"))) {
    it(`${file} matches the schema`, () => {
      const result = roadmapSchema.safeParse(parse(readFileSync(path.join(dir, file), "utf8")));
      expect(result.error?.issues ?? []).toEqual([]);
    });
  }
});

describe("roadmapSchema rules", () => {
  it("rejects duplicate skill ids", () => {
    const r = load("ai-engineer.yaml");
    r.groups[0]!.skills.push(r.groups[0]!.skills[0]!);
    expect(roadmapSchema.safeParse(r).success).toBe(false);
  });

  it("rejects topics split by an unquoted comma", () => {
    const r = load("ai-engineer.yaml");
    r.groups[0]!.skills[0]!.levels.beginner.topics = ["graphs (BFS", "DFS)"];
    expect(roadmapSchema.safeParse(r).success).toBe(false);
  });

  it("rejects a stage with fewer papers than needed to clear it", () => {
    const r = load("ai-engineer.yaml");
    r.groups[0]!.skills[0]!.levels.beginner.papers = 1;
    expect(roadmapSchema.safeParse(r).success).toBe(false);
  });
});

describe("roadmapStats", () => {
  it("counts the AI engineer roadmap", () => {
    expect(roadmapStats(load("ai-engineer.yaml"))).toMatchObject({ groups: 4, skills: 15 });
  });
});
