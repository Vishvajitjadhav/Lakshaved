import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import { roadmapSchema, type Roadmap } from "../domain/schema";

const ROADMAP_DIR = path.join(process.cwd(), "content", "roadmaps");

/** Reads and validates a roadmap from content/. Throws with a readable message if the YAML is invalid. */
export async function loadRoadmap(id: string): Promise<Roadmap> {
  "use cache"; // content changes only on deploy (ADR-0006)
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`invalid roadmap id: ${id}`);
  const raw = await readFile(path.join(ROADMAP_DIR, `${id}.yaml`), "utf8");
  return roadmapSchema.parse(parse(raw));
}
