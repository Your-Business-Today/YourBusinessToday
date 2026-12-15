import { numberOf, roundedToPence } from '../labour/labourFigures';
import { targetCostOf } from './costCentreSummary';
import type { FinancialsExport, KeptRow } from './financialsExport';
import { latestClaimedByLine } from './salesAndClaims';

/** The orders, sales slices and direct cost slices a package holds. */
export interface PackageMembers {
	orders: KeptRow[];
	salesLines: KeptRow[];
	costLines: KeptRow[];
}

/** An open package's live figures. */
export interface OpenPackageFigures {
	sales: number;
	claimed: number;
	target: number;
	woCommitted: number;
	invoiced: number;
	committedOrDirect: number;
	drawdown: number;
	margin: number;
	profitLoss: number;
}

/** An open package's figures from its members, as the portal's package report worked them out. */
export function openPackageFigures(kept: FinancialsExport, members: PackageMembers): OpenPackageFigures {
	const sales = sumOf(members.salesLines, (slice) => numberOf(slice.Amount));
	const target = targetCostOf(sales);
	const orderIds = new Set(members.orders.map((member) => member.WorkOrderId));
	const isMemberOrder = (row: KeptRow) => orderIds.has(row.WorkOrderId);
	const woCommitted = sumOf(kept.workOrderLines.filter(isMemberOrder), (line) => numberOf(line.LineTotal));
	const directSpend = sumOf(members.costLines, (slice) => numberOf(slice.Amount));
	const invoiced = sumOf(kept.workOrderLinks.filter(isMemberOrder), (link) => numberOf(link.Amount)) + directSpend;
	const committedOrDirect = woCommitted + directSpend;
	return {
		sales,
		claimed: roundedToPence(claimedOf(kept, members.salesLines)),
		target,
		woCommitted,
		invoiced,
		committedOrDirect,
		drawdown: target - committedOrDirect,
		margin: target - Math.max(committedOrDirect, invoiced),
		profitLoss: 0
	};
}

function claimedOf(kept: FinancialsExport, salesLines: KeptRow[]): number {
	const lineAmounts = new Map(kept.valuationLines.map((line) => [line.ValuationLineItemId, numberOf(line.LineAmount)]));
	const claimedByLine = latestClaimedByLine(kept);
	return sumOf(salesLines, (slice) => {
		const lineAmount = lineAmounts.get(slice.ValuationLineItemId) ?? 0;
		if (lineAmount === 0) return 0;
		return ((claimedByLine.get(slice.ValuationLineItemId) ?? 0) * numberOf(slice.Amount)) / lineAmount;
	});
}

function sumOf(rows: KeptRow[], amountOf: (row: KeptRow) => number): number {
	return rows.reduce((total, row) => total + amountOf(row), 0);
}
