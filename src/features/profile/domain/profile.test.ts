import { describe, expect, it } from "vitest";
import { avatarProblem, profileSchema } from "./profile";

describe("profileSchema", () => {
  it("accepts a valid profile and coerces minutes", () => {
    expect(profileSchema.parse({ name: " Asha ", dailyGoalMinutes: "60", theme: "dark" })).toEqual({
      name: "Asha",
      dailyGoalMinutes: 60,
      theme: "dark",
    });
  });
  it.each([
    [{ name: "A", dailyGoalMinutes: 60, theme: "light" }],
    [{ name: "Asha", dailyGoalMinutes: 10, theme: "light" }],
    [{ name: "Asha", dailyGoalMinutes: 300, theme: "light" }],
    [{ name: "Asha", dailyGoalMinutes: 60, theme: "blue" }],
  ])("rejects %o", (input) => expect(profileSchema.safeParse(input).success).toBe(false));
});

describe("avatarProblem", () => {
  it("accepts small images", () =>
    expect(avatarProblem({ size: 1000, type: "image/png" })).toBeNull());
  it("rejects other types, empty and large files", () => {
    expect(avatarProblem({ size: 1000, type: "image/gif" })).toMatch(/JPG/);
    expect(avatarProblem({ size: 0, type: "image/png" })).toMatch(/Choose/);
    expect(avatarProblem({ size: 6 * 1024 * 1024, type: "image/png" })).toMatch(/5 MB/);
  });
});
