import {
  profitMoneyOf,
  profitToneOf,
  shareOf,
  type ProfitTone,
} from "./profitDisplay";
import { assumedMarkupMemoOf } from "./profitMemos";
import type { ProfitFigures } from "./profitRow";

/** What one cell of the Profit Summary shows: the figure, its tone, and the lines written beneath it. */
export type ProfitCell = { text: string; tone: ProfitTone; lines: string[] };

export const plain = (
  amount: number,
  lines: (string | null)[] = [],
): ProfitCell => ({
  text: profitMoneyOf(amount),
  tone: "plain" as ProfitTone,
  lines: present(lines),
});
export const profit = (amount: number, margin: number | null): ProfitCell => ({
  text: profitMoneyOf(amount),
  tone: profitToneOf(amount),
  lines: margin === null ? [] : [`${shareOf(margin)} margin`],
});

function present(lines: (string | null)[]): string[] {
  return lines.filter((line): line is string => line !== null);
}

/** The budgeted profit cell: its margin, or what was assumed where no budget was keyed. */
export function budgetCellOf(
  figures: ProfitFigures,
  totalsMemo: string | null,
): ProfitCell {
  const memo = totalsMemo ?? assumedMarkupMemoOf(figures);
  if (figures.budgetedProfit === null)
    return { text: "No budget", tone: "muted", lines: [memo] };
  const cell = profit(figures.budgetedProfit, figures.budgetedMargin);
  return { ...cell, lines: [...cell.lines, ...present([totalsMemo])] };
}
