import {
  budgetedMarginOf,
  budgetedProfitOf,
  costMovementOf,
  marginOn,
  totalBudgetOf,
  type KeyedBudget,
} from "./keyedBudget";

/** One project's facts on the Profit Summary, as the portal's profit row held them. */
export type ProfitFacts = {
  initialContractSum: number;
  initialContractCosts: number;
  netVariations: number;
  certifiedToDate: number;
  actualCostOfSales: number;
  contractValue: number;
  forecastCostOfSales: number;
  worksComplete: number;
  retentionOutstanding: number;
  valueGivenUpAtConclusion: number;
  retentionRelinquished: number;
  budget: KeyedBudget | null;
  depositToRelease: number;
};

/** The figures the table reads, each worked out from the facts exactly as the portal's row worked them out. */
export type ProfitFigures = ProfitFacts & {
  assumedMarkupProfit: number;
  currentProfit: number;
  forecastedProfit: number;
  leftToCertify: number;
  costToComplete: number;
  toFinishProfit: number;
  percentComplete: number | null;
  currentMargin: number | null;
  toFinishMargin: number | null;
  forecastedMargin: number | null;
  budgetedProfit: number | null;
  budgetedMargin: number | null;
  costMovement: number | null;
};

/** The facts with every derived figure; current profit and profit to finish add up to the forecast exactly. */
export function profitFiguresOf(facts: ProfitFacts): ProfitFigures {
  const { budget } = facts;
  const currentProfit = facts.certifiedToDate - facts.actualCostOfSales;
  const forecastedProfit = facts.contractValue - facts.forecastCostOfSales;
  const leftToCertify = facts.contractValue - facts.certifiedToDate;
  const costToComplete = facts.forecastCostOfSales - facts.actualCostOfSales;
  const toFinishProfit = leftToCertify - costToComplete;
  return {
    ...facts,
    assumedMarkupProfit: facts.initialContractSum - facts.initialContractCosts,
    currentProfit,
    forecastedProfit,
    leftToCertify,
    costToComplete,
    toFinishProfit,
    percentComplete: marginOn(facts.worksComplete, facts.contractValue),
    currentMargin: marginOn(currentProfit, facts.certifiedToDate),
    toFinishMargin: marginOn(toFinishProfit, leftToCertify),
    forecastedMargin: marginOn(forecastedProfit, facts.contractValue),
    budgetedProfit: budget === null ? null : budgetedProfitOf(budget),
    budgetedMargin: budget === null ? null : budgetedMarginOf(budget),
    costMovement: budget === null ? null : costMovementOf(budget),
  };
}

type SummedFact = Exclude<keyof ProfitFacts, "budget">;
const summedFacts: SummedFact[] = [
  "initialContractSum",
  "initialContractCosts",
  "netVariations",
  "certifiedToDate",
  "actualCostOfSales",
  "contractValue",
  "forecastCostOfSales",
  "worksComplete",
  "retentionOutstanding",
  "valueGivenUpAtConclusion",
  "retentionRelinquished",
  "depositToRelease",
];

/** The selection summed: every fact added up, every derived figure following from the sums. */
export function totalFactsOf(rows: ProfitFacts[]): ProfitFacts {
  const sums = Object.fromEntries(
    summedFacts.map((fact) => [
      fact,
      rows.reduce((total, row) => total + row[fact], 0),
    ]),
  );
  return {
    ...(sums as Record<SummedFact, number>),
    budget: totalBudgetOf(rows.map((row) => row.budget)),
  };
}
