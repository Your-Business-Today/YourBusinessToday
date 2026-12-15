import { jbbArchiveAwaitingHolding } from "../madeUp/madeUpJbbArchive";
import {
  jbbArchiveManualHolding,
  madeUpRevisedModuleId,
} from "../madeUp/madeUpJbbArchiveManual";
import type { PageAgreement } from "./pageAgreement";

const manualAddress = "/archive/jbb/manual";
const keptAsApproved =
  "Each module, version and acknowledgement is kept as it was; nothing is drafted, approved or acknowledged from here.";

const awaitingVisit = (address: string) => ({
  name: "before the export has arrived",
  address,
  isSignedIn: true,
  isEmpty: true,
  madeUp: jbbArchiveAwaitingHolding,
  mustShow: ["The portal's export has not arrived yet"],
  mustOffer: ["Back to the archive's home"],
});

export const jbbArchiveManualAgreement: PageAgreement = {
  route: "/archive/jbb/manual",
  agreed:
    "The site manual's office master as the portal kept it: every module family by family, with its status, working and published version, " +
    "owner, approver, next review, the views it was published to and how many read it.",
  visits: [
    {
      name: "the office master",
      address: manualAddress,
      isSignedIn: true,
      isEmpty: false,
      madeUp: jbbArchiveManualHolding,
      mustShow: [
        "Site manual",
        "Governance",
        "GOV-01",
        "Made-up daily site routine",
        "Approved",
        "Draft",
        "SM",
        "SM · H&S · Foreman",
      ],
      mustOffer: ["GOV-01", "Site Manager view"],
      rowsAreOnlyRead: keptAsApproved,
    },
    awaitingVisit(manualAddress),
  ],
};

export const jbbArchiveManualModuleAgreement: PageAgreement = {
  route: "/archive/jbb/manual/[manualModuleId]",
  agreed:
    "One module of the site manual: its controls, its working text, the text the site still read while a new version was drafted, " +
    "every approved version with how many read it, and every acknowledgement with the name typed.",
  visits: [
    {
      name: "a module being revised",
      address: `${manualAddress}/${madeUpRevisedModuleId}`,
      isSignedIn: true,
      isEmpty: false,
      madeUp: jbbArchiveManualHolding,
      mustShow: [
        "RUN-01",
        "Working text — v2",
        "Made-up routine, second draft.",
        "What the site sees now — v1",
        "Made-up routine as the site reads it.",
        "Made-up first issue.",
        "Current",
        "Made-up Sam Field",
        "daily-diary",
        "Site Manager view",
      ],
      mustOffer: ["← Site manual"],
      rowsAreOnlyRead: keptAsApproved,
    },
  ],
};

export const jbbArchiveManualViewAgreement: PageAgreement = {
  route: "/archive/jbb/manual/view/[view]",
  agreed:
    "The site manual as one role read it: the approved text of every module published to that view, family by family, as at the export, " +
    "with how many read each.",
  visits: [
    {
      name: "the site manager's view",
      address: `${manualAddress}/view/SiteManager`,
      isSignedIn: true,
      isEmpty: false,
      madeUp: jbbArchiveManualHolding,
      mustShow: [
        "Site Manager view",
        "2 approved modules",
        "Made-up governance text.",
        "Made-up routine as the site reads it.",
        "Read by 1",
      ],
      mustOffer: ["Office master"],
      rowsAreOnlyRead: keptAsApproved,
    },
    {
      name: "the H&S officer's view",
      address: `${manualAddress}/view/HealthAndSafetyOfficer`,
      isSignedIn: true,
      isEmpty: false,
      madeUp: jbbArchiveManualHolding,
      mustShow: [
        "H&S Officer view",
        "1 approved modules",
        "Made-up how the manual works",
      ],
      mustOffer: ["Office master"],
      rowsAreOnlyRead: keptAsApproved,
    },
    awaitingVisit(`${manualAddress}/view/SiteManager`),
  ],
};
