import { CentreFigures } from './centreFigures';
import type { CodeSums } from './codeSums';
import { targetCostOf, type CostCentreSummary } from './costCentreSummary';
import type { PackagedScope } from './packagedScope';

/** The centres' figures with the money reconciliation packages account for taken off, as the portal's financials showed them. */
export function nettedCentreFigures(summaries: CostCentreSummary[], committed: CodeSums, scope: PackagedScope): CentreFigures {
	return new CentreFigures(
		summaries.map((summary) => nettedSummary(summary, scope)),
		committed.less(scope.workOrders)
	);
}

function nettedSummary(summary: CostCentreSummary, scope: PackagedScope): CostCentreSummary {
	const sales = summary.sales - scope.sales.amountOf(summary.code);
	return {
		...summary,
		sales,
		claimed: summary.claimed - scope.claimed.amountOf(summary.code),
		budgetedCost: targetCostOf(sales),
		actualCost: summary.actualCost - scope.actual.amountOf(summary.code),
		nonWorkOrderCost: summary.nonWorkOrderCost - scope.nonWorkOrder.amountOf(summary.code)
	};
}
