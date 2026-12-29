import { describe, expect, it } from "vitest";
import { isActive } from "./nav-items";

describe("isActive", () => {
  it("matches the dashboard only on /", () => {
    expect(isActive("/", "/")).toBe(true);
    expect(isActive("/", "/subjects")).toBe(false);
  });
  it("matches nested routes but not prefixes of other words", () => {
    expect(isActive("/tests", "/tests/python-emerging-1")).toBe(true);
    expect(isActive("/tests", "/testsuite")).toBe(false);
  });
});

import { visibleNavItems } from "./nav-items";

describe("visibleNavItems", () => {
  it("hides Admin from learners", () => {
    expect(visibleNavItems(false).map((i) => i.label)).not.toContain("Admin");
    expect(visibleNavItems(true).map((i) => i.label)).toContain("Admin");
  });
});
