import { numberOf, roundedToPence } from "../../labour/labourFigures";
import { costCentreSummariesOf } from "../../financials/costCentreSummary";
import { financialsOf } from "../../financials/financialsLines";
import type {
  FinancialsExport,
  KeptRow,
} from "../../financials/financialsExport";
import { committedByCode } from "../../financials/workOrderCommitments";
import { latestClaimOf } from "../../financials/salesAndClaims";
import { keyedBudgetOf } from "./budgetForecast";
import { concludedFactsOf, conclusionOf } from "./concludedProfit";
import type { ProfitFacts } from "./profitRow";
import { depositToReleaseOf } from "./depositRelease";
import { valuationStandingOf } from "./profitValuation";

/** What one project's Profit Summary row is read from: its kept row, its financials, its invoices and its keyed budgets. */
export type ProfitSources = {
  projectFields: Record<string, string>;
  kept: FinancialsExport;
  invoices: KeptRow[];
  budgets: KeptRow[];
};

const certifiedStatuses = new Set(["1", "2"]);
const assumedMarkup = 1.1;

/** The project's facts, as the portal's profit row read them, and as a concluded contract's final account reads them. */
export function profitFactsOf({
  projectFields,
  kept,
  invoices,
  budgets,
}: ProfitSources): ProfitFacts {
  const claim = latestClaimReadingOf(kept);
  const { standing } = claim;
  const revisedSum = standing.contractSum + standing.netVariations;
  const { total } = financialsOf(kept).netted;
  const budget = budgetOf(kept, revisedSum, budgets);
  const facts: ProfitFacts = {
    initialContractSum: standing.contractSum,
    initialContractCosts: roundedToPence(standing.contractSum / assumedMarkup),
    netVariations: standing.netVariations,
    certifiedToDate: certifiedToDateOf(invoices),
    actualCostOfSales: total.costOfSales,
    contractValue: revisedSum,
    forecastCostOfSales: budget?.forecastCost ?? total.forecast,
    worksComplete: standing.worksComplete,
    retentionOutstanding: standing.retentionOutstanding,
    valueGivenUpAtConclusion: 0,
    retentionRelinquished: 0,
    budget,
    depositToRelease: claim.depositToRelease,
  };
  return concludedFactsOf(facts, conclusionOf(projectFields));
}

function latestClaimReadingOf(kept: FinancialsExport) {
  const latestClaim = latestClaimOf(kept.claims);
  const claimId = latestClaim?.ValuationClaimId;
  const claimLines = kept.claimLines.filter(
    (claimLine) => claimLine.ValuationClaimId === claimId,
  );
  const lines = kept.valuationLines;
  const standing = valuationStandingOf(lines, latestClaim, claimLines);
  const depositToRelease = depositToReleaseOf(
    standing.contractSum,
    lines,
    latestClaim,
    claimLines,
  );
  return { standing, depositToRelease };
}

function budgetOf(
  kept: FinancialsExport,
  revisedSum: number,
  budgets: KeptRow[],
) {
  return keyedBudgetOf(
    revisedSum,
    budgets,
    costCentreSummariesOf(kept),
    committedByCode(kept),
  );
}

/** What has been certified: every issued or paid invoice, gross of the deposit credited on it. */
export function certifiedToDateOf(invoices: KeptRow[]): number {
  const certified = invoices.filter((invoice) =>
    certifiedStatuses.has(invoice.Status),
  );
  return certified.reduce(
    (total, invoice) =>
      total + numberOf(invoice.Amount) + numberOf(invoice.DepositCredited),
    0,
  );
}
