import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import { mergeRoadmap } from "../domain/merge";
import { coreFileSchema, roadmapFileSchema, type CoreFile, type Roadmap } from "../domain/schema";

const CONTENT = path.join(process.cwd(), "content");
const SLUG = /^[a-z0-9-]+$/;

async function readYaml(...parts: string[]) {
  return parse(await readFile(path.join(CONTENT, ...parts), "utf8"));
}

/** Reads a target, merges the cores it includes, and validates it. Throws a readable error on bad YAML. */
export async function loadRoadmap(id: string): Promise<Roadmap> {
  "use cache"; // content changes only on deploy (ADR-0006)
  if (!SLUG.test(id)) throw new Error(`invalid roadmap id: ${id}`);
  const target = roadmapFileSchema.parse(await readYaml("roadmaps", `${id}.yaml`));
  const cores: Record<string, CoreFile> = {};
  for (const coreId of target.includes) {
    if (!SLUG.test(coreId)) throw new Error(`invalid core id: ${coreId}`);
    cores[coreId] = coreFileSchema.parse(await readYaml("core", `${coreId}.yaml`));
  }
  return mergeRoadmap(target, cores);
}

/** Ids of every target in content/roadmaps (files starting with "_" are skipped). */
export async function listRoadmapIds(): Promise<string[]> {
  "use cache";
  const files = await readdir(path.join(CONTENT, "roadmaps"));
  return files
    .filter((f) => f.endsWith(".yaml") && !f.startsWith("_"))
    .map((f) => f.replace(/\.yaml$/, ""))
    .sort();
}
