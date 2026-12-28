import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "./progress";

describe("Progress", () => {
  it("clamps values into 0–100", () => {
    render(<Progress value={140} label="RAG" />);
    expect(screen.getByRole("progressbar", { name: "RAG" })).toHaveAttribute(
      "aria-valuenow",
      "100",
    );
  });
});
