import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { mergeRoadmap } from "./merge";
import { coreFileSchema, roadmapFileSchema, roadmapSchema, type CoreFile } from "./schema";
import { roadmapStats } from "./stats";

const content = path.join(process.cwd(), "content");
const yamlFiles = (dir: string) =>
  readdirSync(path.join(content, dir)).filter((f) => f.endsWith(".yaml"));
const read = (dir: string, file: string) =>
  parse(readFileSync(path.join(content, dir, file), "utf8"));

const cores: Record<string, CoreFile> = Object.fromEntries(
  yamlFiles("core").map((f) => {
    const c = coreFileSchema.parse(read("core", f));
    return [c.id, c];
  }),
);
const load = (file: string) => mergeRoadmap(roadmapFileSchema.parse(read("roadmaps", file)), cores);

describe("content files", () => {
  for (const file of yamlFiles("core")) {
    it(`core/${file} matches the schema`, () => {
      expect(coreFileSchema.safeParse(read("core", file)).error?.issues ?? []).toEqual([]);
    });
  }
  for (const file of yamlFiles("roadmaps")) {
    it(`roadmaps/${file} merges with its cores and validates`, () => {
      expect(() => load(file)).not.toThrow();
    });
  }
});

describe("mergeRoadmap", () => {
  it("puts core groups first and marks them", () => {
    const r = load("ai-engineer.yaml");
    expect(r.groups.map((g) => [g.id, g.core])).toEqual([
      ["dsa", true],
      ["cs-fundamentals", true],
      ["programming", false],
      ["building-software", false],
      ["ai-engineering", false],
    ]);
  });

  it("includes all four CS fundamentals", () => {
    const cs = load("ai-engineer.yaml").groups.find((g) => g.id === "cs-fundamentals");
    expect(cs?.skills.map((s) => s.id)).toEqual(["os", "cn", "dbms", "oop"]);
  });

  it("fails on an unknown core", () => {
    const t = roadmapFileSchema.parse(read("roadmaps", "ai-engineer.yaml"));
    expect(() => mergeRoadmap({ ...t, includes: ["nope"] }, cores)).toThrow(/unknown core/);
  });
});

describe("roadmapSchema rules", () => {
  it("rejects duplicate skill ids", () => {
    const r = load("ai-engineer.yaml");
    r.groups[0]!.skills.push(r.groups[0]!.skills[0]!);
    expect(roadmapSchema.safeParse(r).success).toBe(false);
  });

  it("rejects topics split by an unquoted comma", () => {
    const r = load("ai-engineer.yaml");
    r.groups[0]!.skills[0]!.levels.emerging.topics = ["graphs (BFS", "DFS)"];
    expect(roadmapSchema.safeParse(r).success).toBe(false);
  });

  it("rejects a stage with fewer papers than needed to clear it", () => {
    const r = load("ai-engineer.yaml");
    r.groups[0]!.skills[0]!.levels.emerging.papers = 1;
    expect(roadmapSchema.safeParse(r).success).toBe(false);
  });
});

describe("roadmapStats", () => {
  it("counts the AI engineer roadmap", () => {
    expect(roadmapStats(load("ai-engineer.yaml"))).toMatchObject({ groups: 5, skills: 15 });
  });
});
