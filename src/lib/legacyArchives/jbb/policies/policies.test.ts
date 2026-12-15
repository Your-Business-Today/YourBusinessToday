import { describe, expect, it } from "vitest";
import { madeUpPolicyTables } from "$lib/tests/pageChecks/madeUp/madeUpJbbArchivePolicies";
import { outstandingPillOf, policyTitleOf } from "./archivedPolicy";
import { policyRegisterOf } from "./policyRegister";

const policies = policyRegisterOf({
  documents: madeUpPolicyTables.PolicyDocuments,
  signOffs: madeUpPolicyTables.PolicySignOffs,
});

describe("the archived policies register", () => {
  it("lists the revisions latest published first, a superseded one marked", () => {
    expect(policies.map(policyTitleOf)).toEqual([
      "Made-up fire safety policy",
      "Made-up NDA",
      "Made-up fire safety policy · superseded",
    ]);
  });

  it("counts who signed and who was left to chase", () => {
    expect(
      policies.map((policy) => [
        policy.signedCount,
        outstandingPillOf(policy).label,
      ]),
    ).toEqual([
      [1, "1 to chase"],
      [1, "All signed"],
      [0, "All signed"],
    ]);
  });

  it("puts those still to sign first, saying how each was asked", () => {
    const [current] = policies;
    expect(
      current.signOffs.map(({ who, details, isSigned, wayOfSigning }) => [
        who,
        details,
        isSigned,
        wayOfSigning,
      ]),
    ).toEqual([
      [
        "Made-up Alex Brook (alex@made-up.example)",
        "Foreman, Made-up Oak Groundworks",
        false,
        "by link",
      ],
      ["Made-up Sam Field (sam@made-up.example)", "", true, "on their login"],
    ]);
  });

  it("reads the standard declaration where the publisher wrote none", () => {
    const nda = policies.find(({ title }) => title === "Made-up NDA");
    expect(nda?.declaration).toBe(
      "I have read and understood this policy and will comply with it",
    );
  });
});
