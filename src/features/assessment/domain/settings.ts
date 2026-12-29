import { z } from "zod";

const paperSchema = z.object({
  questions: z.number().int().min(5).max(40),
  minutes: z.number().int().min(5).max(30),
});

/** content/assessment.yaml: paper size per level and how deep each bank should be. */
export const assessmentSettingsSchema = z.object({
  bankDepth: z.number().int().min(1).max(10),
  levels: z.object({ emerging: paperSchema, proficient: paperSchema, advanced: paperSchema }),
});

export type AssessmentSettings = z.infer<typeof assessmentSettingsSchema>;
