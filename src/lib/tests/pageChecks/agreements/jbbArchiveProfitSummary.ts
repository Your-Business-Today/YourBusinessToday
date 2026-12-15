import { jbbArchiveAwaitingHolding } from "../madeUp/madeUpJbbArchive";
import { jbbArchiveProfitHolding } from "../madeUp/madeUpJbbArchiveProfit";
import type { PageAgreement } from "./pageAgreement";

const address = "/archive/jbb/finance/profit-summary";

export const jbbArchiveProfitSummaryAgreement: PageAgreement = {
  route: address,
  agreed:
    "The portal's Profit Summary as it stood: one row per project with the deal as budgeted, what is certified and spent, the current profit, " +
    "what is left to certify and to spend, and the forecast at completion, the selection totalled beneath, the three tiles above, live jobs first or every job kept.",
  visits: [
    {
      name: "the live jobs",
      address,
      isSignedIn: true,
      isEmpty: false,
      madeUp: jbbArchiveProfitHolding,
      mustShow: [
        "Alder Row",
        "Birch Lane",
        "Budgeted profit",
        "Forecast profit",
        "Biggest swing vs the deal",
        "The deal",
        "£5,000.00",
      ],
      mustOffer: ["Live jobs", "Every job"],
      rowsAreOnlyRead:
        "The figures are worked from the export as the portal worked them; nothing is changed from here.",
    },
    {
      name: "every job kept",
      address: `${address}?scope=every`,
      isSignedIn: true,
      isEmpty: false,
      madeUp: jbbArchiveProfitHolding,
      mustShow: ["Cedar Court", "3 projects"],
      mustOffer: ["Live jobs"],
      rowsAreOnlyRead:
        "The figures are worked from the export as the portal worked them; nothing is changed from here.",
    },
    {
      name: "before the export has arrived",
      address,
      isSignedIn: true,
      isEmpty: true,
      madeUp: jbbArchiveAwaitingHolding,
      mustShow: ["The portal's export has not arrived yet"],
      mustOffer: ["Back to the archive's home"],
    },
  ],
};
