import {
  compactMoneyOf,
  profitMoneyOf,
  profitToneOf,
  shareOf,
  type ProfitTone,
} from "./profitDisplay";
import { profitFiguresOf, totalFactsOf, type ProfitFigures } from "./profitRow";

/** One tile on the Profit Summary's strip: its figure, the line beneath it and the tone of each. */
export type ProfitTile = {
  label: string;
  figure: string;
  tone: ProfitTone;
  line: string;
  lineTone: ProfitTone;
};

/** A selected project and its figures, as the strip and the table read them. */
export type ProfitEntry = { name: string; figures: ProfitFigures };

const noBudget = "No budget";

/** The three tiles: the deal, the landing, and the job to ask about first. */
export function profitTilesOf(entries: ProfitEntry[]): ProfitTile[] {
  const rows = entries.map((entry) => entry.figures);
  const total = profitFiguresOf(totalFactsOf(rows));
  return [budgetTileOf(total), forecastTileOf(total), swingTileOf(entries)];
}

function budgetTileOf(total: ProfitFigures): ProfitTile {
  const label = "Budgeted profit";
  const { budget } = total;
  if (budget === null || total.budgetedProfit === null) {
    const line = "No cost code budgets keyed on the selected projects";
    return { label, figure: noBudget, tone: "muted", line, lineTone: "muted" };
  }
  const margin =
    total.budgetedMargin === null ? "" : `${shareOf(total.budgetedMargin)} on `;
  const line = `${margin}${compactMoneyOf(budget.revenue)} revised sum`;
  return {
    label,
    figure: profitMoneyOf(total.budgetedProfit),
    tone: profitToneOf(total.budgetedProfit),
    line,
    lineTone: "muted",
  };
}

function forecastTileOf(total: ProfitFigures): ProfitTile {
  const margin =
    total.forecastedMargin === null
      ? ""
      : `${shareOf(total.forecastedMargin)} on `;
  const line = `${margin}${compactMoneyOf(total.contractValue)} incl. variations`;
  const tone = profitToneOf(total.forecastedProfit);
  return {
    label: "Forecast profit",
    figure: profitMoneyOf(total.forecastedProfit),
    tone,
    line,
    lineTone: "muted",
  };
}

function swingTileOf(entries: ProfitEntry[]): ProfitTile {
  const label = "Biggest swing vs the deal";
  const swing = biggestSwingOf(entries);
  if (swing === null) {
    const line = "A swing needs a keyed budget to swing from";
    return { label, figure: noBudget, tone: "muted", line, lineTone: "muted" };
  }
  const arrow = swing.movement < 0 ? "▼" : "▲";
  const line = `${arrow} ${compactMoneyOf(Math.abs(swing.movement))} forecast vs budgeted profit`;
  const tone = profitToneOf(swing.movement);
  return { label, figure: swing.name, tone, line, lineTone: tone };
}

type Swing = { name: string; movement: number };

/** The budgeted project whose forecast sits furthest from its keyed budget, or none when nothing is budgeted. */
export function biggestSwingOf(entries: ProfitEntry[]): Swing | null {
  const swings = entries.flatMap(({ name, figures }) =>
    figures.costMovement === null
      ? []
      : [{ name, movement: figures.costMovement }],
  );
  return swings.reduce<Swing | null>(
    (biggest, swing) =>
      biggest === null || Math.abs(swing.movement) > Math.abs(biggest.movement)
        ? swing
        : biggest,
    null,
  );
}
