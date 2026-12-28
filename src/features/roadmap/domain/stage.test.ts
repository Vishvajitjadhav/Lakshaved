import { describe, expect, it } from "vitest";
import { isStageCleared, stageStates } from "./stage";

describe("stageStates", () => {
  it("marks beginner active when nothing is cleared", () => {
    expect(stageStates([])).toEqual({ beginner: "active", middle: "idle", advanced: "idle" });
  });
  it("moves the active stage forward", () => {
    expect(stageStates(["beginner", "middle"])).toEqual({
      beginner: "cleared",
      middle: "cleared",
      advanced: "active",
    });
  });
  it("shows every stage idle for a subject never attempted", () => {
    expect(stageStates([], false)).toEqual({ beginner: "idle", middle: "idle", advanced: "idle" });
  });
  it("has no active stage when all are cleared", () => {
    expect(Object.values(stageStates(["beginner", "middle", "advanced"]))).not.toContain("active");
  });
});

describe("isStageCleared", () => {
  it("needs the pass mark on two different papers", () => {
    expect(isStageCleared({ p1: 85 }, 80, 2)).toBe(false);
    expect(isStageCleared({ p1: 85, p2: 79 }, 80, 2)).toBe(false);
    expect(isStageCleared({ p1: 80, p2: 92 }, 80, 2)).toBe(true);
  });
});
