import { numberOf } from '../labour/labourFigures';
import { CodeSums } from './codeSums';
import type { FinancialsExport } from './financialsExport';
import { proportionalShares } from './shares';

/** A work order's coded value on one cost code. */
export interface CodeTotal {
	code: string;
	total: number;
}

/** Each of the project's work orders' value by cost code, codes in order, leaving out orders worth nothing. */
export function codeTotalsByOrder(kept: FinancialsExport): Map<string, CodeTotal[]> {
	const projectOrders = new Set(kept.workOrders.filter((order) => order.ProjectId === kept.projectId).map((order) => order.WorkOrderId));
	const byOrder = new Map<string, CodeSums>();
	for (const line of kept.workOrderLines) {
		const isCoded = projectOrders.has(line.WorkOrderId) && (line.CostCode ?? '') !== '';
		if (!isCoded) continue;
		const sums = byOrder.get(line.WorkOrderId) ?? new CodeSums();
		sums.add(line.CostCode, numberOf(line.LineTotal));
		byOrder.set(line.WorkOrderId, sums);
	}
	const totals = new Map<string, CodeTotal[]>();
	for (const [orderId, sums] of byOrder) {
		const codeTotals = sums.codes.map((code) => ({ code, total: sums.amountOf(code) })).sort(byCode);
		const isWorthSomething = codeTotals.reduce((sum, { total }) => sum + total, 0) !== 0;
		if (isWorthSomething) totals.set(orderId, codeTotals);
	}
	return totals;
}

/** An amount dealt across an order's codes by their value, the last code taking what rounding left over. */
export function apportion(amount: number, codeTotals: CodeTotal[]): { code: string; share: number }[] {
	const shares = proportionalShares(amount, codeTotals.map(({ total }) => total));
	return codeTotals.map(({ code }, index) => ({ code, share: shares[index] }));
}

function byCode(first: CodeTotal, second: CodeTotal): number {
	if (first.code === second.code) return 0;
	return first.code < second.code ? -1 : 1;
}
