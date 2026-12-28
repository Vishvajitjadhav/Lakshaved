import { z } from "zod";

/** Stages of a subject, in order (design: Beginner → Middle → Advanced). */
export const LEVELS = ["beginner", "middle", "advanced"] as const;
export const levelSchema = z.enum(LEVELS);
export type Level = z.infer<typeof levelSchema>;

export const LEVEL_LABEL: Record<Level, string> = {
  beginner: "Beginner",
  middle: "Middle",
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
    beginner: levelSpecSchema,
    middle: levelSpecSchema,
    advanced: levelSpecSchema,
  }),
});

export const roadmapSchema = z
  .object({
    id: slug,
    title: z.string(),
    goal: z.string(),
    audience: z.string(),
    passMark: z.number().min(50).max(100),
    papersToClear: z.number().int().min(1),
    testMinutes: z.object({ min: z.number().int(), max: z.number().int().max(30) }),
    groups: z
      .array(z.object({ id: slug, title: z.string(), skills: z.array(skillSchema).min(1) }))
      .min(1),
  })
  .superRefine((r, ctx) => {
    const skills = r.groups.flatMap((g) => g.skills);
    const ids = skills.map((s) => s.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    if (dupes.length) ctx.addIssue({ code: "custom", message: `duplicate skill ids: ${dupes}` });
    for (const s of skills)
      for (const l of LEVELS)
        if (s.levels[l].papers < r.papersToClear)
          ctx.addIssue({
            code: "custom",
            message: `${s.id}.${l} has ${s.levels[l].papers} papers; clearing needs ${r.papersToClear}`,
          });
  });

export type Roadmap = z.infer<typeof roadmapSchema>;
export type Skill = Roadmap["groups"][number]["skills"][number];
