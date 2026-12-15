import { profitMoneyOf, signedMoneyOf } from "./profitDisplay";
import type { ProfitFigures } from "./profitRow";

/** The memo under Certified: the retention still held, or what the client kept at conclusion. */
export function retentionMemoOf(row: ProfitFigures): string | null {
  if (row.retentionOutstanding > 0)
    return `${profitMoneyOf(row.retentionOutstanding)} retention held`;
  if (row.retentionRelinquished > 0)
    return `${profitMoneyOf(row.retentionRelinquished)} retention relinquished`;
  return null;
}

/** The memo under Final sales: the variations the contract value carries. */
export function variationsMemoOf(row: ProfitFigures): string {
  if (row.netVariations === 0) return "no variations";
  return `${signedMoneyOf(row.netVariations)} variations`;
}

/** The memo under the deal on a project with no keyed budget: the profit an assumed markup would make. */
export function assumedMarkupMemoOf(row: ProfitFigures): string {
  return `${profitMoneyOf(row.assumedMarkupProfit)} at an assumed 10% markup`;
}

/** The memo when the forecast cost has run over the keyed budget. */
export function overBudgetMemoOf(row: ProfitFigures): string | null {
  if (row.costMovement === null || row.costMovement >= 0) return null;
  return `${signedMoneyOf(-row.costMovement)} over budget`;
}

/** The memo on the totals when only some of the projects have a keyed budget. */
export function budgetCoverageOf(rows: ProfitFigures[]): string | null {
  const budgeted = rows.filter((row) => row.budget !== null).length;
  if (budgeted === rows.length) return null;
  return `${budgeted} of ${rows.length} projects budgeted`;
}
