import { describe, expect, it } from "vitest";
import { formatMinutes, readinessTone, weekSummary } from "./rules";

describe("readinessTone", () => {
  it.each([
    [0, "brand"],
    [44, "brand"],
    [45, "neutral"],
    [59, "neutral"],
    [60, "success"],
    [100, "success"],
  ])("%i%% → %s", (pct, tone) => expect(readinessTone(pct)).toBe(tone));
});

describe("formatMinutes", () => {
  it("formats hours and minutes", () => {
    expect(formatMinutes(345)).toBe("5 h 45 min");
    expect(formatMinutes(120)).toBe("2 h");
    expect(formatMinutes(25)).toBe("25 min");
    expect(formatMinutes(0)).toBe("0 min");
  });
});

const day = (label: string, minutes: number) => ({ label, minutes, correct: 0, answered: 0 });

describe("weekSummary", () => {
  it("matches the design's example week", () => {
    const week = [
      day("Friday", 0),
      day("Saturday", 90),
      day("Sunday", 75),
      day("Monday", 60),
      day("Tuesday", 30),
      day("Wednesday", 65),
      day("Today", 25),
    ];
    expect(weekSummary(week, 60)).toEqual({
      headline: "5 h 45 min in the last 7 days.",
      detail: "You reached your 60 minutes on 4 days. You missed Friday, and Tuesday was short.",
    });
  });

  it("never calls today missed or short", () => {
    const week = [day("Mon", 60), day("Today", 0)];
    expect(weekSummary(week, 60).detail).toBe("You reached your 60 minutes on 1 day.");
  });

  it("lists several missed days", () => {
    const week = [day("Mon", 0), day("Tue", 0), day("Wed", 0), day("Today", 10)];
    expect(weekSummary(week, 60).detail).toContain("You missed Mon, Tue and Wed.");
  });
});
