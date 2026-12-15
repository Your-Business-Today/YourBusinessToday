import { numberOf } from "../../labour/labourFigures";
import { CodeSums, codesAcross } from "../../financials/codeSums";
import type { KeptRow } from "../../financials/financialsExport";
import type { CostCentreSummary } from "../../financials/costCentreSummary";
import type { KeyedBudget } from "./keyedBudget";

/** The project's keyed budget against its revised sum, its cost landed code by code; none where no budget was keyed. */
export function keyedBudgetOf(
  revisedSum: number,
  budgets: KeptRow[],
  summaries: CostCentreSummary[],
  committed: CodeSums,
): KeyedBudget | null {
  const budgeted = budgetedByCode(budgets);
  const keyedCost = sumAcross(budgeted, budgeted.codes);
  if (keyedCost === 0) return null;
  const forecastCost = forecastCostOf(budgeted, summaries, committed);
  return { revenue: revisedSum, cost: keyedCost, forecastCost };
}

function budgetedByCode(budgets: KeptRow[]): CodeSums {
  const budgeted = new CodeSums();
  for (const budget of budgets)
    budgeted.add(budget.CostCode ?? "", numberOf(budget.AllocatedAmount));
  return budgeted;
}

function sumAcross(sums: CodeSums, codes: string[]): number {
  return codes.reduce((total, code) => total + sums.amountOf(code), 0);
}

function forecastCostOf(
  budgeted: CodeSums,
  summaries: CostCentreSummary[],
  committed: CodeSums,
): number {
  const nonWorkOrder = new CodeSums();
  const finalised = new CodeSums();
  for (const summary of summaries)
    nonWorkOrder.add(summary.code, summary.nonWorkOrderCost);
  for (const summary of summaries.filter((each) => each.isFinalised))
    finalised.add(summary.code, 0);
  const forecastOf = (code: string) => {
    const spent = committed.amountOf(code) + nonWorkOrder.amountOf(code);
    const uncommitted = finalised.has(code)
      ? 0
      : Math.max(budgeted.amountOf(code) - spent, 0);
    return spent + uncommitted;
  };
  const codes = codesAcross([budgeted, nonWorkOrder, committed]);
  return codes.reduce((total, code) => total + forecastOf(code), 0);
}
