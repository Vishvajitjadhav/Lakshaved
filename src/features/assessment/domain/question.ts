import { z } from "zod";
import { levelSchema } from "@/features/roadmap";

const slug = z.string().regex(/^[a-z0-9-]+$/, "use kebab-case ids");

/** Kinds of question, used for the per-level kind mix (assessment design §5, §7). */
export const QUESTION_KINDS = [
  "concept",
  "code",
  "scenario",
  "debug",
  "compare",
  "complexity",
] as const;
export const questionKindSchema = z.enum(QUESTION_KINDS);

const OPTION_IDS = ["a", "b", "c", "d"] as const;
const BANNED_OPTIONS = /^(all|none) of the above\.?$/i;

const optionSchema = z.object({
  id: z.enum(OPTION_IDS),
  text: z
    .string()
    .trim()
    .min(1)
    .refine((t) => !BANNED_OPTIONS.test(t), { message: `no "all/none of the above"` }),
  correct: z.boolean().optional(),
});

const referenceSchema = z.object({ title: z.string().min(3), url: z.url() });

/** One MCQ as written in content/question-banks/<subject>/<level>/<topic>.yaml. */
export const questionSchema = z
  .object({
    id: slug,
    topic: slug,
    kind: questionKindSchema,
    difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    prompt: z.string().trim().min(10),
    options: z.array(optionSchema).length(4),
    // "The explanation is what teaches": required, short (≈ 3 sentences).
    explanation: z.string().trim().min(10).max(600),
    example: z.string().trim().min(10).optional(),
    bridge: z.string().trim().min(10).optional(),
    references: z.array(referenceSchema).min(1).max(2),
    tags: z.array(slug).default([]),
  })
  .superRefine((q, ctx) => {
    const ids = q.options.map((o) => o.id);
    if (new Set(ids).size !== ids.length)
      ctx.addIssue({ code: "custom", path: ["options"], message: "option ids must be unique" });
    const texts = q.options.map((o) => o.text.toLowerCase());
    if (new Set(texts).size !== texts.length)
      ctx.addIssue({ code: "custom", path: ["options"], message: "option texts must differ" });
    const correct = q.options.filter((o) => o.correct).length;
    if (correct !== 1)
      ctx.addIssue({
        code: "custom",
        path: ["options"],
        message: `exactly one correct option needed, found ${correct}`,
      });
  });

/** A bank file is a plain list of questions, all on the file's topic. */
export const questionFileSchema = z.array(questionSchema).min(1);

export type QuestionKind = z.infer<typeof questionKindSchema>;
export type Question = z.infer<typeof questionSchema>;
/** A question with the subject and level it was loaded from. */
export type BankQuestion = Question & { subject: string; level: z.infer<typeof levelSchema> };
