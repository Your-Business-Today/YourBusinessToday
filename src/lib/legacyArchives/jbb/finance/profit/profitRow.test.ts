import { describe, expect, it } from "vitest";
import { profitFiguresOf, totalFactsOf, type ProfitFacts } from "./profitRow";
import { concludedFactsOf } from "./concludedProfit";

const madeUpFacts = (overrides: Partial<ProfitFacts> = {}): ProfitFacts => ({
  initialContractSum: 110_000,
  initialContractCosts: 100_000,
  netVariations: 10_000,
  certifiedToDate: 60_000,
  actualCostOfSales: 50_000,
  contractValue: 120_000,
  forecastCostOfSales: 100_000,
  worksComplete: 60_000,
  retentionOutstanding: 3_000,
  valueGivenUpAtConclusion: 0,
  retentionRelinquished: 0,
  budget: { revenue: 120_000, cost: 95_000, forecastCost: 100_000 },
  depositToRelease: 0,
  ...overrides,
});

describe("a project's profit row", () => {
  it("splits the forecast into profit to date and profit to finish, adding up exactly", () => {
    const figures = profitFiguresOf(madeUpFacts());
    expect(figures.currentProfit).toBe(10_000);
    expect(figures.forecastedProfit).toBe(20_000);
    expect(figures.leftToCertify).toBe(60_000);
    expect(figures.costToComplete).toBe(50_000);
    expect(figures.currentProfit + figures.toFinishProfit).toBe(
      figures.forecastedProfit,
    );
  });

  it("reads the deal from the keyed budget, and the landing against it", () => {
    const figures = profitFiguresOf(madeUpFacts());
    expect(figures.budgetedProfit).toBe(25_000);
    expect(figures.costMovement).toBe(-5_000);
  });

  it("has no budgeted profit where nothing was keyed", () => {
    expect(
      profitFiguresOf(madeUpFacts({ budget: null })).budgetedProfit,
    ).toBeNull();
  });

  it("adds the selection up fact by fact", () => {
    const total = totalFactsOf([madeUpFacts(), madeUpFacts({ budget: null })]);
    expect(total.certifiedToDate).toBe(120_000);
    const { budget } = total;
    expect(budget?.cost).toBe(95_000);
  });
});

describe("a concluded contract", () => {
  it("lands at what was certified when the client keeps the retention", () => {
    const facts = concludedFactsOf(madeUpFacts(), {
      isRetentionRelinquished: true,
      retentionStillHeld: null,
    });
    const figures = profitFiguresOf(facts);
    expect(figures.leftToCertify).toBe(0);
    expect(figures.costToComplete).toBe(0);
    expect(facts.retentionRelinquished).toBe(3_000);
    expect(facts.valueGivenUpAtConclusion).toBe(60_000);
  });

  it("keeps the retention still held as left to certify", () => {
    const facts = concludedFactsOf(madeUpFacts(), {
      isRetentionRelinquished: false,
      retentionStillHeld: 2_500,
    });
    expect(profitFiguresOf(facts).leftToCertify).toBe(2_500);
  });
});
