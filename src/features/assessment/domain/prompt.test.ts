import { describe, expect, it } from "vitest";
import { splitPrompt } from "./prompt";

describe("splitPrompt", () => {
  it("keeps plain text as one part", () => {
    expect(splitPrompt("Which OOP idea is this?\n")).toEqual([
      { type: "text", text: "Which OOP idea is this?" },
    ]);
  });

  it("splits text, code and trailing text", () => {
    const p = "What does this print?\n```python\nprint(1)\nprint(2)\n```\nPick one.";
    expect(splitPrompt(p)).toEqual([
      { type: "text", text: "What does this print?" },
      { type: "code", lang: "python", code: "print(1)\nprint(2)" },
      { type: "text", text: "Pick one." },
    ]);
  });

  it("handles two code blocks and no language", () => {
    const p = "```\na\n```\n```java\nb\n```";
    expect(splitPrompt(p)).toEqual([
      { type: "code", lang: "", code: "a" },
      { type: "code", lang: "java", code: "b" },
    ]);
  });

  it("returns nothing for an empty prompt", () => {
    expect(splitPrompt("  ")).toEqual([]);
  });
});
