import { describe, expect, it } from "vitest";
import { isActive } from "./nav-items";

describe("isActive", () => {
  it("matches the dashboard only on /", () => {
    expect(isActive("/", "/")).toBe(true);
    expect(isActive("/", "/subjects")).toBe(false);
  });
  it("matches nested routes but not prefixes of other words", () => {
    expect(isActive("/tests", "/tests/python-beginner-1")).toBe(true);
    expect(isActive("/tests", "/testsuite")).toBe(false);
  });
});
