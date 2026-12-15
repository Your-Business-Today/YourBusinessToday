import type { CentreFigures } from './centreFigures';
import { salesCompletionOf } from './costCentreSummary';

const tenths = 10;

/** One line of the financials table: a cost centre, or a group of them read as one. */
export interface LineFigures {
	contractSales: number;
	salesCompletion: number;
	claim: number;
	target: number;
	workOrders: number;
	nonWorkOrder: number;
	committed: number;
	drawdown: number;
	overspend: number;
	forecast: number;
	profitLoss: number;
	costCompletion: number;
	costOfSales: number;
	isAllFinalised: boolean;
	isAnyFinalised: boolean;
	hasAnyValue: boolean;
}

/** A line's figures over its cost codes, as the portal's Financials tab worked them out. */
export function lineFiguresOf(figures: CentreFigures, codes: string[]): LineFigures {
	const summed = (amountOf: (code: string) => number) => figures.sumOf(codes, amountOf);
	const contractSales = summed((code) => figures.summaryOf(code)?.sales ?? 0);
	const claim = summed((code) => figures.summaryOf(code)?.claimed ?? 0);
	const workOrders = summed((code) => figures.committedTo(code));
	const nonWorkOrder = summed((code) => figures.summaryOf(code)?.nonWorkOrderCost ?? 0);
	const drawdown = figures.drawdownOf(codes);
	return {
		contractSales,
		salesCompletion: salesCompletionOf(claim, contractSales),
		claim,
		target: summed((code) => figures.summaryOf(code)?.budgetedCost ?? 0),
		workOrders,
		nonWorkOrder,
		committed: workOrders + nonWorkOrder,
		drawdown,
		overspend: figures.overspendOf(codes),
		forecast: workOrders + nonWorkOrder + drawdown,
		profitLoss: figures.profitLossOf(codes),
		costCompletion: costCompletionOf(figures, codes),
		costOfSales: summed((code) => figures.summaryOf(code)?.actualCost ?? 0),
		isAllFinalised: codes.length > 0 && codes.every((code) => figures.isFinalised(code)),
		isAnyFinalised: codes.some((code) => figures.isFinalised(code)),
		hasAnyValue: codes.some((code) => hasValue(figures, code))
	};
}

function costCompletionOf(figures: CentreFigures, codes: string[]): number {
	const targetOf = (code: string) => figures.summaryOf(code)?.budgetedCost ?? 0;
	const percentOf = (code: string) => figures.summaryOf(code)?.costCompletionPercent ?? 0;
	const target = figures.sumOf(codes, targetOf);
	const weightedPercent = figures.sumOf(codes, (code) => percentOf(code) * targetOf(code));
	if (target !== 0) return toTenths(weightedPercent / target);
	if (codes.length === 0) return 0;
	return toTenths(figures.sumOf(codes, percentOf) / codes.length);
}

function hasValue(figures: CentreFigures, code: string): boolean {
	if (figures.committedTo(code) !== 0) return true;
	const summary = figures.summaryOf(code);
	if (summary === undefined) return false;
	const amounts = [summary.sales, summary.claimed, summary.budgetedCost, summary.actualCost, summary.nonWorkOrderCost, summary.costCompletionPercent];
	return summary.isFinalised || amounts.some((amount) => amount !== 0);
}

function toTenths(amount: number): number {
	return Math.round(amount * tenths) / tenths;
}
