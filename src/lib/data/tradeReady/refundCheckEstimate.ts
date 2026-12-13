import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import type { TypedRefundFigures } from './checklistBasis';
import { cisRefundFor, type CisRefundEstimate } from './cisRefund';
import { deductionChoices, type DeductionChoice } from './deductionChoices';

export function refundCheckEstimate(
	typed: TypedRefundFigures,
	deductionChoice: DeductionChoice,
	exactDeducted: number | null,
	rules: TaxYearRules
): CisRefundEstimate | null {
	if (typed.paid === null) return null;
	return cisRefundFor({ paid: typed.paid, workCosts: typed.workCosts ?? 0, deductionChoice, exactDeducted }, rules);
}

export function exampleRefund(rules: TaxYearRules): number {
	const examplePay = 30000;
	const exampleCosts = 3000;
	const example = cisRefundFor({ paid: examplePay, workCosts: exampleCosts, deductionChoice: deductionChoices.registered, exactDeducted: null }, rules);
	return example.difference;
}
