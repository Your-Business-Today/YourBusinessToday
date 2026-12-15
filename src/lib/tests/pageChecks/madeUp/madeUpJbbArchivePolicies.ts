import {
  jbbArchiveHoldingOf,
  type MadeUpExport,
} from "./madeUpJbbArchiveExport";
import { madeUpJbbArchiveId } from "./madeUpJbbArchive";
import type { MadeUpData, MadeUpRow } from "../standIn/madeUpData";

const keptMoment = (day: string) => `${day}T09:00:00.0000000+00:00`;
const policyFileContainer = "form-evidence";
const keptPolicyFilePath = "policies/mu-policy-fire-2/made-up-fire-safety.pdf";

/** The made-up current revision the policies page opens. */
export const madeUpCurrentPolicyId = "mu-policy-fire-2";

const madeUpPolicy = (
  id: string,
  title: string,
  revision: string,
  publishedOn: string,
  more: Record<string, string> = {},
) => ({
  PolicyDocumentId: id,
  Title: title,
  Summary: "",
  Revision: revision,
  PublishedByEmail: "office@made-up.example",
  PublishedAt: keptMoment(publishedOn),
  IsActive: "true",
  Declaration: "",
  FileName: "",
  FileBlobRef: "",
  ReviewDueOn: "",
  ReviewReminderRaisedFor: "",
  ...more,
});

const madeUpSignOff = (
  id: string,
  policyId: string,
  email: string,
  more: Record<string, string> = {},
) => ({
  PolicySignOffId: id,
  PolicyDocumentId: policyId,
  RecipientEmail: email,
  RequestedAt: keptMoment("2026-10-01"),
  SignedAt: "",
  SignedName: "",
  RecipientName: "",
  CompanyName: "",
  Position: "",
  FormInviteId: "",
  FormSubmissionId: "",
  ...more,
});

/** Two revisions of a fire safety policy, the second current with its PDF, and an NDA everyone signed. */
export const madeUpPolicyTables: MadeUpExport = {
  PolicyDocuments: [
    madeUpPolicy(
      "mu-policy-fire-1",
      "Made-up fire safety policy",
      "1",
      "2026-03-02",
      { IsActive: "false" },
    ),
    madeUpPolicy(
      madeUpCurrentPolicyId,
      "Made-up fire safety policy",
      "2",
      "2026-10-01",
      {
        FileName: "made-up-fire-safety.pdf",
        FileBlobRef: keptPolicyFilePath,
        ReviewDueOn: "2027-10-01",
        Declaration: "I have read the made-up fire safety policy",
      },
    ),
    madeUpPolicy("mu-policy-nda", "Made-up NDA", "1", "2026-05-04"),
  ],
  PolicySignOffs: [
    madeUpSignOff("mu-sign-1", madeUpCurrentPolicyId, "sam@made-up.example", {
      SignedAt: keptMoment("2026-10-02"),
      SignedName: "Made-up Sam Field",
      RecipientName: "Made-up Sam Field",
    }),
    madeUpSignOff("mu-sign-2", madeUpCurrentPolicyId, "alex@made-up.example", {
      RecipientName: "Made-up Alex Brook",
      CompanyName: "Made-up Oak Groundworks",
      Position: "Foreman",
      FormInviteId: "mu-invite-1",
    }),
    madeUpSignOff("mu-sign-3", "mu-policy-nda", "sam@made-up.example", {
      SignedAt: keptMoment("2026-05-05"),
      SignedName: "Made-up Sam Field",
    }),
  ],
};

const storedPolicyFile: MadeUpRow = {
  id: "99999999-9999-4999-8999-000000000789",
  archive_id: madeUpJbbArchiveId,
  container: policyFileContainer,
  file_path: keptPolicyFilePath,
  folder_path: keptPolicyFilePath.slice(0, keptPolicyFilePath.lastIndexOf("/")),
  byte_count: 4096,
  sha256: "8".repeat(64),
  arrived_at: "2026-12-03T15:20:00Z",
};

/** The archive's project keeping a made-up export of published policies and who signed them. */
export function jbbArchivePoliciesHolding(): MadeUpData {
  return jbbArchiveHoldingOf(madeUpPolicyTables, [storedPolicyFile]);
}
