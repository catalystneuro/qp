import { describe, expect, it } from "vitest";
import { readStartQuestion, takeStartQuestion } from "./startQuestion";

describe("readStartQuestion", () => {
  it("reads q, trimmed", () => {
    expect(
      readStartQuestion("?q=%20place%20cells%20in%20rat%20hippocampus%20"),
    ).toBe("place cells in rat hippocampus");
    expect(readStartQuestion("?q=mouse+hippocampus&embed=1")).toBe(
      "mouse hippocampus",
    );
  });

  it("gives nothing for a missing or blank q", () => {
    expect(readStartQuestion("")).toBeUndefined();
    expect(readStartQuestion("?q=%20%20")).toBeUndefined();
  });

  it("caps very long questions", () => {
    expect(readStartQuestion(`?q=${"a".repeat(5000)}`)).toHaveLength(2000);
  });
});

describe("takeStartQuestion", () => {
  it("hands nothing out when the page opened without q", () => {
    expect(takeStartQuestion()).toBeUndefined();
  });
});
