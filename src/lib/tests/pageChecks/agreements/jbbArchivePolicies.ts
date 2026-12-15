import { jbbArchiveAwaitingHolding } from "../madeUp/madeUpJbbArchive";
import {
  jbbArchivePoliciesHolding,
  madeUpCurrentPolicyId,
} from "../madeUp/madeUpJbbArchivePolicies";
import type { PageAgreement } from "./pageAgreement";

const policiesAddress = "/archive/jbb/policies";
const keptAsSigned =
  "Each revision and signature is kept as it was; nothing is published, sent or chased from here.";

export const jbbArchivePoliciesAgreement: PageAgreement = {
  route: "/archive/jbb/policies",
  agreed:
    "Every policy revision the portal published for signing, latest first, with how many signed and how many were left to chase, " +
    "its review date and PDF; opening a revision shows its declaration and everyone asked to sign it, signed or not, on their login or by link.",
  visits: [
    {
      name: "the published revisions",
      address: policiesAddress,
      isSignedIn: true,
      isEmpty: false,
      madeUp: jbbArchivePoliciesHolding,
      mustShow: [
        "Policies & sign-off",
        "Made-up fire safety policy · superseded",
        "Made-up NDA",
        "1 to chase",
        "All signed",
        "Open",
      ],
      mustOffer: ["Made-up NDA"],
      rowsAreOnlyRead: keptAsSigned,
    },
    {
      name: "one revision opened",
      address: `${policiesAddress}?policy=${madeUpCurrentPolicyId}`,
      isSignedIn: true,
      isEmpty: false,
      madeUp: jbbArchivePoliciesHolding,
      mustShow: [
        "Declaration: I have read the made-up fire safety policy",
        "Made-up Alex Brook (alex@made-up.example)",
        "Foreman, Made-up Oak Groundworks",
        "not yet signed",
        "by link",
        "as “Made-up Sam Field”",
        "on their login",
      ],
      mustOffer: [],
      rowsAreOnlyRead: keptAsSigned,
    },
    {
      name: "before the export has arrived",
      address: policiesAddress,
      isSignedIn: true,
      isEmpty: true,
      madeUp: jbbArchiveAwaitingHolding,
      mustShow: ["The portal's export has not arrived yet"],
      mustOffer: ["Back to the archive's home"],
    },
  ],
};
