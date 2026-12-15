import { isKeptTrue, numberOf, roundedToPence } from '../labour/labourFigures';
import { CodeSums, codesAcross } from './codeSums';
import type { FinancialsExport } from './financialsExport';
import { labourByCode, pendingLabourByCode } from './labourCosts';
import { actualByCode } from './ledgerActuals';
import { claimedByCode, salesByCode } from './salesAndClaims';
import { attributedSpendOf } from './attributedSpend';

const markupPercent = 10;
const costFactor = 1 / (1 + markupPercent / 100);
const wholePercent = 100;
const tenths = 10;

/** One cost centre's figures, as the portal's financial summary worked them out. */
export interface CostCentreSummary {
	code: string;
	sales: number;
	claimed: number;
	budgetedCost: number;
	actualCost: number;
	nonWorkOrderCost: number;
	costCompletionPercent: number;
	isFinalised: boolean;
	pendingLabour: number;
}

/** Every cost centre the project's figures touch, each with its summary. */
export function costCentreSummariesOf(kept: FinancialsExport): CostCentreSummary[] {
	const sales = salesByCode(kept);
	const claimed = claimedByCode(kept);
	const spend = attributedSpendOf(kept, actualByCode(kept));
	const labour = labourByCode(kept);
	const pending = pendingLabourByCode(kept);
	const progress = costProgressByCode(kept);
	const codes = codesAcross([sales, spend.actual, progress.percents, labour, pending]);
	return codes.map((code) => ({
		code,
		sales: sales.amountOf(code),
		claimed: claimed.amountOf(code),
		budgetedCost: targetCostOf(sales.amountOf(code)),
		actualCost: spend.actual.amountOf(code) + labour.amountOf(code),
		nonWorkOrderCost: spend.nonWorkOrder.amountOf(code) + labour.amountOf(code),
		costCompletionPercent: progress.percents.amountOf(code),
		isFinalised: progress.finalised.has(code),
		pendingLabour: pending.amountOf(code)
	}));
}

/** The cost a sales value is meant to be bought for, at the portal's assumed markup. */
export function targetCostOf(sales: number): number {
	return roundedToPence(sales * costFactor);
}

/** The share of a centre's sales claimed so far, to one place. */
export function salesCompletionOf(claimed: number, sales: number): number {
	if (sales === 0) return 0;
	return Math.round((claimed / sales) * wholePercent * tenths) / tenths;
}

function costProgressByCode(kept: FinancialsExport): { percents: CodeSums; finalised: CodeSums } {
	const percents = new CodeSums();
	const finalised = new CodeSums();
	for (const progress of kept.costProgress) {
		percents.add(progress.CostCode, numberOf(progress.CostCompletionPercent));
		if (isKeptTrue(progress.IsFinalised)) finalised.add(progress.CostCode, 0);
	}
	return { percents, finalised };
}
