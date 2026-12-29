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

import { safeCrop } from "./profile";

describe("safeCrop", () => {
  it("rounds and keeps a square inside the image", () => {
    expect(safeCrop({ x: 10.4, y: 20.6, width: 200.2, height: 199.7 }, 900, 600)).toEqual({
      left: 10,
      top: 21,
      width: 200,
      height: 200,
    });
  });
  it("clamps a crop that runs past the edge", () => {
    expect(safeCrop({ x: 800, y: 500, width: 300, height: 300 }, 900, 600)).toEqual({
      left: 800,
      top: 500,
      width: 100,
      height: 100,
    });
  });
  it("rejects negative offsets by clamping to 0, and tiny crops", () => {
    expect(safeCrop({ x: -50, y: -5, width: 100, height: 100 }, 900, 600)?.left).toBe(0);
    expect(safeCrop({ x: 890, y: 0, width: 100, height: 100 }, 900, 600)).toBeNull();
  });
});
