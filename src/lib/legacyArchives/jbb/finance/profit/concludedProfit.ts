import { isKeptTrue, numberOf } from "../../labour/labourFigures";
import { landedAt } from "./keyedBudget";
import type { ProfitFacts } from "./profitRow";

/** How a concluded contract ended, as its project row kept it. */
export type ContractConclusion = {
  isRetentionRelinquished: boolean;
  retentionStillHeld: number | null;
};

/** The project's conclusion from its kept row; none for a contract never concluded. */
export function conclusionOf(
  projectFields: Record<string, string>,
): ContractConclusion | null {
  const certificate = (projectFields.ConcludedAtCertificate ?? "").trim();
  if (certificate === "") return null;
  const stillHeld = (projectFields.ConclusionRetentionStillHeld ?? "").trim();
  return {
    isRetentionRelinquished: isKeptTrue(projectFields.IsRetentionRelinquished),
    retentionStillHeld: stillHeld === "" ? null : numberOf(stillHeld),
  };
}

/** The facts of a concluded contract: its final account is what was certified, plus any retention still to be released. */
export function concludedFactsOf(
  facts: ProfitFacts,
  conclusion: ContractConclusion | null,
): ProfitFacts {
  if (conclusion === null) return facts;
  const retentionStillDue = conclusion.isRetentionRelinquished
    ? 0
    : (conclusion.retentionStillHeld ?? facts.retentionOutstanding);
  const retentionGivenUp = conclusion.isRetentionRelinquished
    ? facts.retentionOutstanding
    : 0;
  const finalAccount = facts.certifiedToDate + retentionStillDue;
  const { budget } = facts;
  return {
    ...facts,
    contractValue: finalAccount,
    forecastCostOfSales: facts.actualCostOfSales,
    worksComplete: finalAccount,
    retentionOutstanding: retentionStillDue,
    retentionRelinquished: retentionGivenUp,
    valueGivenUpAtConclusion: facts.contractValue - finalAccount,
    budget: budget === null ? null : landedAt(budget, facts.actualCostOfSales),
  };
}
