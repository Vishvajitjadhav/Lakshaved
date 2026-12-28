import { roadmapSchema, type CoreFile, type Roadmap, type RoadmapFile } from "./schema";

/**
 * Puts the included cores (DSA, CS fundamentals…) in front of the target's own groups and validates the result.
 * Throws if an included core is missing or ids collide.
 */
export function mergeRoadmap(
  target: RoadmapFile,
  cores: Readonly<Record<string, CoreFile>>,
): Roadmap {
  const coreGroups = target.includes.flatMap((id) => {
    const core = cores[id];
    if (!core) throw new Error(`${target.id} includes unknown core "${id}"`);
    return core.groups.map((g) => ({ ...g, core: true }));
  });
  // `includes` is not part of the merged shape; Zod strips unknown keys.
  return roadmapSchema.parse({ ...target, groups: [...coreGroups, ...target.groups] });
}
