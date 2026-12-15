import {
  retentionMemoOf,
  variationsMemoOf,
  overBudgetMemoOf,
} from "./profitMemos";
import { budgetCellOf, plain, profit, type ProfitCell } from "./profitCells";
import type { ProfitFigures } from "./profitRow";
import type { ProfitBandKey } from "./profitScope";

/** One figure column of the Profit Summary's table. */
export type ProfitColumn = {
  key: string;
  label: string;
  band: ProfitBandKey;
  cellOf: (figures: ProfitFigures, totalsMemo: string | null) => ProfitCell;
};

/** The table's figure columns in the portal's order: the deal, where each job stands, what is left, where it lands. */
export const profitColumns: ProfitColumn[] = [
  {
    key: "budgeted",
    label: "Budgeted profit",
    band: "now",
    cellOf: budgetCellOf,
  },
  {
    key: "certified",
    label: "Certified",
    band: "now",
    cellOf: (row) => plain(row.certifiedToDate, [retentionMemoOf(row)]),
  },
  {
    key: "cost",
    label: "Cost to date",
    band: "now",
    cellOf: (row) => plain(row.actualCostOfSales),
  },
  {
    key: "current",
    label: "Current profit",
    band: "now",
    cellOf: (row) => profit(row.currentProfit, row.currentMargin),
  },
  {
    key: "left",
    label: "Left to certify",
    band: "finish",
    cellOf: (row) => plain(row.leftToCertify),
  },
  {
    key: "deposit",
    label: "Deposit to release",
    band: "finish",
    cellOf: (row) => plain(row.depositToRelease),
  },
  {
    key: "ctc",
    label: "Cost to complete",
    band: "finish",
    cellOf: (row) => plain(row.costToComplete),
  },
  {
    key: "tofinish",
    label: "Profit to finish",
    band: "finish",
    cellOf: (row) => profit(row.toFinishProfit, row.toFinishMargin),
  },
  {
    key: "sales",
    label: "Final sales",
    band: "landing",
    cellOf: (row) => plain(row.contractValue, [variationsMemoOf(row)]),
  },
  {
    key: "finalcost",
    label: "Final cost",
    band: "landing",
    cellOf: (row) => plain(row.forecastCostOfSales, [overBudgetMemoOf(row)]),
  },
  {
    key: "forecast",
    label: "Forecast profit",
    band: "landing",
    cellOf: (row) => profit(row.forecastedProfit, row.forecastedMargin),
  },
];
