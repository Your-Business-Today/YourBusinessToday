/** A project's keyed cost code budgets against its revised sum: the deal as signed, and where its cost now lands. */
export type KeyedBudget = {
  revenue: number;
  cost: number;
  forecastCost: number;
};

/** The budgeted profit: the revised sum less the keyed cost. */
export function budgetedProfitOf(budget: KeyedBudget): number {
  return budget.revenue - budget.cost;
}

/** How far the landing has moved from the deal; negative is a job forecast to cost more than its budget. */
export function costMovementOf(budget: KeyedBudget): number {
  return budget.cost - budget.forecastCost;
}

/** The budgeted margin on the revised sum; none where there is no revenue to measure against. */
export function budgetedMarginOf(budget: KeyedBudget): number | null {
  return marginOn(budgetedProfitOf(budget), budget.revenue);
}

/** The budget with its forecast cost landed at the final cost, as a concluded contract's budget reads. */
export function landedAt(budget: KeyedBudget, finalCost: number): KeyedBudget {
  return { ...budget, forecastCost: finalCost };
}

/** The budgets added up; none where no project has one keyed. */
export function totalBudgetOf(
  budgets: (KeyedBudget | null)[],
): KeyedBudget | null {
  const keyed = budgets.filter(
    (budget): budget is KeyedBudget => budget !== null,
  );
  if (keyed.length === 0) return null;
  const sum = (amountOf: (budget: KeyedBudget) => number) =>
    keyed.reduce((total, budget) => total + amountOf(budget), 0);
  return {
    revenue: sum((budget) => budget.revenue),
    cost: sum((budget) => budget.cost),
    forecastCost: sum((budget) => budget.forecastCost),
  };
}

/** A profit against its own revenue; none where the revenue is nil. */
export function marginOn(profit: number, revenue: number): number | null {
  if (revenue === 0) return null;
  return profit / revenue;
}
