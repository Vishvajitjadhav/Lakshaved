// Public API of the roadmap feature. Import from "@/features/roadmap", never from its internals.
export { LEVELS, roadmapSchema, type Level, type Roadmap, type Skill } from "./domain/schema";
export { roadmapStats } from "./domain/stats";
export { SkillGrid } from "./components/skill-grid";
