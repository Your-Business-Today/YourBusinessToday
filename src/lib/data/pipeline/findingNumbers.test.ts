import { describe, expect, it } from "vitest";
import { findingKeyOf } from "./findingNumbers";

describe("the key to the finding numbers on an email", () => {
  it("names each finding the email uses once, in number order", () => {
    const key = findingKeyOf([
      "none",
      "how_it_runs",
      "what_they_do",
      "how_it_runs",
      "none",
    ]);
    expect(key).toEqual([
      { number: 1, label: "What they do" },
      { number: 5, label: "How it runs, and what we would automate first" },
    ]);
  });

  it("is empty for an email that uses no finding", () => {
    expect(findingKeyOf(["none", "none"])).toEqual([]);
  });
});
