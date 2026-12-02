import { describe, expect, it } from "vitest";
import {
  describeEmptyBatch,
  type ProspectingCounts,
} from "./prospectingCounts";

const nothing: ProspectingCounts = {
  pickedCount: 0,
  emailsFoundCount: 0,
  draftedCount: 0,
  awaitingReviewCount: 0,
  sentCount: 0,
};

describe("describeEmptyBatch", () => {
  it("says no firm is picked yet when the picker has not run", () => {
    expect(describeEmptyBatch(nothing)).toContain("not picked any firms");
  });

  it("says no email is found yet when firms are picked but none has an address", () => {
    expect(describeEmptyBatch({ ...nothing, pickedCount: 12 })).toContain(
      "no email has been found",
    );
  });

  it("says nothing waits when firms have emails and the batch is reviewed", () => {
    expect(
      describeEmptyBatch({ ...nothing, pickedCount: 12, emailsFoundCount: 4 }),
    ).toContain("Nothing waiting for review");
  });
});
