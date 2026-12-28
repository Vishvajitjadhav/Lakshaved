import { describe, expect, it } from "vitest";
import { canChangeRole, inviteSchema } from "./invite";

describe("inviteSchema", () => {
  it("normalises and validates emails", () => {
    expect(inviteSchema.parse({ email: "  Friend@Example.COM " }).email).toBe("friend@example.com");
    expect(inviteSchema.safeParse({ email: "nope" }).success).toBe(false);
  });
});

describe("canChangeRole", () => {
  it("blocks an admin from demoting themselves", () => {
    expect(canChangeRole("a", "a", "learner")).toBe(false);
    expect(canChangeRole("a", "a", "admin")).toBe(true);
    expect(canChangeRole("a", "b", "learner")).toBe(true);
  });
});
