import { describe, expect, it } from "vitest";
import { initials } from "./initials";

describe("initials", () => {
  it("uses first and last name", () => {
    expect(initials("Vishvajit Jadhav")).toBe("VJ");
    expect(initials("Ram Kumar Singh")).toBe("RS");
    expect(initials("asha")).toBe("A");
    expect(initials("  ")).toBe("?");
  });
});
