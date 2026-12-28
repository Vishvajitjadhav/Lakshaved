import { z } from "zod";

export const LEVELS = ["emerging", "proficient", "advanced"] as const;
export const levelSchema = z.enum(LEVELS);
export type Level = z.infer<typeof levelSchema>;

const slug = z.string().regex(/^[a-z0-9-]+$/, "use kebab-case ids");

const levelSpecSchema = z.object({
  tests: z.number().int().min(1).max(5),
  topics: z.array(z.string().min(2)).min(1),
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

export const roadmapSchema = z
  .object({
    id: slug,
    title: z.string(),
    goal: z.string(),
    audience: z.string(),
    passMarks: z.object({
      emerging: z.number().min(50).max(100),
      proficient: z.number().min(50).max(100),
      advanced: z.number().min(50).max(100),
    }),
    testMinutes: z.object({ min: z.number().int(), max: z.number().int().max(30) }),
    groups: z
      .array(z.object({ id: slug, title: z.string(), skills: z.array(skillSchema).min(1) }))
      .min(1),
  })
  .superRefine((r, ctx) => {
    const ids = r.groups.flatMap((g) => g.skills.map((s) => s.id));
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    if (dupes.length) ctx.addIssue({ code: "custom", message: `duplicate skill ids: ${dupes}` });
  });

export type Roadmap = z.infer<typeof roadmapSchema>;
export type Skill = Roadmap["groups"][number]["skills"][number];
