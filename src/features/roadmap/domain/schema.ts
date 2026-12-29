import { z } from "zod";

/** Levels of a subject, in order (founder decision, ADR-0015): Emerging → Proficient → Advanced. */
export const LEVELS = ["emerging", "proficient", "advanced"] as const;
export const levelSchema = z.enum(LEVELS);
export type Level = z.infer<typeof levelSchema>;

export const LEVEL_LABEL: Record<Level, string> = {
  emerging: "Emerging",
  proficient: "Proficient",
  advanced: "Advanced",
};

const slug = z.string().regex(/^[a-z0-9-]+$/, "use kebab-case ids");

const levelSpecSchema = z.object({
  papers: z.number().int().min(1).max(6),
  topics: z
    .array(
      z
        .string()
        .min(2)
        // Catches YAML flow lists split at commas, e.g. [graphs (BFS, DFS)] → "graphs (BFS".
        .refine((t) => (t.match(/\(/g)?.length ?? 0) === (t.match(/\)/g)?.length ?? 0), {
          message: "unbalanced parentheses: quote topics that contain commas",
        }),
    )
    .min(1),
});

const skillSchema = z.object({
  id: slug,
  title: z.string().min(2),
  why: z.string().min(5),
  levels: z.object({
    emerging: levelSpecSchema,
    proficient: levelSpecSchema,
    advanced: levelSpecSchema,
  }),
});

const groupSchema = z.object({ id: slug, title: z.string(), skills: z.array(skillSchema).min(1) });

/** content/core/<id>.yaml: subjects every target must include (ADR-0011). */
export const coreFileSchema = z.object({
  id: slug,
  title: z.string(),
  groups: z.array(groupSchema).min(1),
});

const targetFields = {
  id: slug,
  title: z.string(),
  goal: z.string(),
  audience: z.string(),
  passMark: z.number().min(50).max(100),
  papersToClear: z.number().int().min(1),
  testMinutes: z.object({ min: z.number().int(), max: z.number().int().max(30) }),
};

/** content/roadmaps/<id>.yaml as written: a target's own groups plus the cores it includes. */
export const roadmapFileSchema = z.object({
  ...targetFields,
  includes: z.array(slug).default([]),
  groups: z.array(groupSchema).min(1),
});

/** A target after merging its cores. Core groups come first and carry `core: true`. */
export const roadmapSchema = z
  .object({
    ...targetFields,
    groups: z.array(groupSchema.extend({ core: z.boolean().default(false) })).min(1),
  })
  .superRefine((r, ctx) => {
    const skills = r.groups.flatMap((g) => g.skills);
    for (const [kind, ids] of [
      ["group", r.groups.map((g) => g.id)],
      ["skill", skills.map((s) => s.id)],
    ] as const) {
      const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
      if (dupes.length)
        ctx.addIssue({ code: "custom", message: `duplicate ${kind} ids: ${dupes}` });
    }
    for (const s of skills)
      for (const l of LEVELS)
        if (s.levels[l].papers < r.papersToClear)
          ctx.addIssue({
            code: "custom",
            message: `${s.id}.${l} has ${s.levels[l].papers} papers; clearing needs ${r.papersToClear}`,
          });
  });

export type RoadmapFile = z.infer<typeof roadmapFileSchema>;
export type CoreFile = z.infer<typeof coreFileSchema>;
export type Roadmap = z.infer<typeof roadmapSchema>;
export type Skill = Roadmap["groups"][number]["skills"][number];
