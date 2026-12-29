import { z } from "zod";

export const THEMES = ["system", "light", "dark"] as const;
export type ThemePreference = (typeof THEMES)[number];

/** Editable profile fields. Same schema on the form and in the Server Action. */
export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name is too long"),
  dailyGoalMinutes: z.coerce
    .number()
    .int()
    .min(15, "At least 15 minutes")
    .max(240, "At most 4 hours"),
  theme: z.enum(THEMES),
});
export type ProfileInput = z.infer<typeof profileSchema>;

export const AVATAR = {
  maxBytes: 5 * 1024 * 1024,
  types: ["image/jpeg", "image/png", "image/webp"] as const,
  size: 256, // stored as a 256×256 WebP, about 10–40 KB
};

/** Returns an error message for a bad avatar upload, or null when it is acceptable. */
export function avatarProblem(file: { size: number; type: string }): string | null {
  if (!file.size) return "Choose an image first.";
  if (!(AVATAR.types as readonly string[]).includes(file.type))
    return "Use a JPG, PNG or WebP image.";
  if (file.size > AVATAR.maxBytes) return "Image must be 5 MB or smaller.";
  return null;
}

/** Square crop area chosen in the browser, in pixels of the (orientation-corrected) original image. */
export const cropSchema = z.object({
  x: z.coerce.number().finite(),
  y: z.coerce.number().finite(),
  width: z.coerce.number().finite().positive(),
  height: z.coerce.number().finite().positive(),
});
export type Crop = z.infer<typeof cropSchema>;

/**
 * Makes a crop safe to apply: whole pixels, square, inside the image, at least 32 px.
 * Returns null when nothing usable is left (the server then uses a centred square).
 */
export function safeCrop(crop: Crop, imageWidth: number, imageHeight: number) {
  const left = Math.max(0, Math.round(crop.x));
  const top = Math.max(0, Math.round(crop.y));
  const side = Math.min(
    Math.round(Math.min(crop.width, crop.height)),
    imageWidth - left,
    imageHeight - top,
  );
  return side >= 32 ? { left, top, width: side, height: side } : null;
}
