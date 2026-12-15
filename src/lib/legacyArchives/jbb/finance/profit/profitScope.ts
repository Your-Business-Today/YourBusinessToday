import type { ProfitScope } from "./profitSelection";

const everyJob: ProfitScope = "every";

/** The scope a page address asks for: every job when it says so, else the live jobs the portal opened on. */
export function profitScopeOf(asked: string | null): ProfitScope {
  if (asked === everyJob) return everyJob;
  return "live";
}

/** The two scopes as tabs. */
export const profitScopeTabs = [
  { key: "live", label: "Live jobs", count: null, href: "?" },
  { key: "every", label: "Every job", count: null, href: `?scope=${everyJob}` },
];

/** The three panels the table's bands are read in. */
export type ProfitBandKey = "now" | "finish" | "landing";

/** The bands the columns fall in, as the portal's table headed them, two of them read in one panel. */
export const profitBands: {
  key: ProfitBandKey;
  title: string;
  reads: string;
}[] = [
  {
    key: "now",
    title: "The deal and the current position",
    reads:
      "Keyed cost code budgets, then valuations and allocated Xero cost on a certified basis.",
  },
  { key: "finish", title: "To finish", reads: "Today to completion." },
  {
    key: "landing",
    title: "Forecast at completion",
    reads: "Contract and variations, as the Financials tab reads them.",
  },
];
