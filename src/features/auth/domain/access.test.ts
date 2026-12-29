import { describe, expect, it } from "vitest";
import { can, initialRole, maySignUp } from "./access";

const admins = ["founder@example.com"];

describe("initialRole", () => {
  it("makes listed emails admin, case-insensitively", () => {
    expect(initialRole(" Founder@Example.com ", admins)).toBe("admin");
    expect(initialRole("friend@example.com", admins)).toBe("learner");
  });
});

describe("maySignUp", () => {
  it("allows admins and invited emails only", () => {
    expect(maySignUp("founder@example.com", admins, [])).toBe(true);
    expect(maySignUp("Friend@Example.com", admins, ["friend@example.com"])).toBe(true);
    expect(maySignUp("stranger@example.com", admins, ["friend@example.com"])).toBe(false);
  });
});

describe("can", () => {
  it("lets only admins manage content and people", () => {
    expect(can("admin", "content:manage")).toBe(true);
    expect(can("learner", "content:manage")).toBe(false);
    expect(can("learner", "people:invite")).toBe(false);
  });
  it("lets everyone edit their own profile", () => {
    expect(can("learner", "profile:editOwn")).toBe(true);
    expect(can("admin", "profile:editOwn")).toBe(true);
  });
});

import { safeNextPath } from "./access";

describe("safeNextPath", () => {
  it.each([
    ["/profile", "/profile"],
    ["/tests/python?x=1", "/tests/python?x=1"],
    ["//evil.example", "/"],
    ["/\\evil.example", "/"],
    ["https://evil.example", "/"],
    ["", "/"],
    [undefined, "/"],
    [["/a"], "/"],
  ])("%o → %s", (input, expected) => expect(safeNextPath(input)).toBe(expected));
});
