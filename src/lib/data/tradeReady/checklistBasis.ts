import { roundToPence } from '$lib/data/books/money';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import { deductionAnswers, type ChecklistAnswers, type DeductionAnswer } from './checklistAnswers';
import { selfEmployedTaxOn } from './cisRefund';
import { workingGuesses } from './workingGuesses';

export type TypedRefundFigures = { paid: number | null; workCosts: number | null };

export type ChecklistBasis = {
	pay: number;
	workCosts: number;
	deductionRate: number;
	deducted: number;
	due: number;
	shortfall: number;
	refund: number;
	isPayTyped: boolean;
	areWorkCostsTyped: boolean;
};

export function checklistBasisFor(answers: ChecklistAnswers, typed: TypedRefundFigures, rules: TaxYearRules): ChecklistBasis {
	const isPayTyped = typed.paid !== null && typed.paid > 0;
	const pay = isPayTyped ? (typed.paid ?? 0) : guessedPayFor(answers);
	const areWorkCostsTyped = isPayTyped && typed.workCosts !== null;
	const workCosts = areWorkCostsTyped ? (typed.workCosts ?? 0) : roundToPence(pay * workingGuesses.workCostsShareOfPay);
	const deductionRate = rateFor(answers.deduction, rules);
	const deducted = roundToPence(pay * deductionRate);
	const { due } = selfEmployedTaxOn(pay, workCosts, rules);
	return {
		pay,
		workCosts,
		deductionRate,
		deducted,
		due,
		shortfall: Math.max(0, roundToPence(due - deducted)),
		refund: Math.max(0, roundToPence(deducted - due)),
		isPayTyped,
		areWorkCostsTyped
	};
}

function guessedPayFor(answers: ChecklistAnswers): number {
	const { payBracket } = answers;
	if (payBracket === undefined) return workingGuesses.payBeforeAnyAnswer;
	return workingGuesses.middleOfPayBracket[payBracket];
}

function rateFor(deduction: DeductionAnswer | undefined, rules: TaxYearRules): number {
	const { constructionIndustryScheme: scheme } = rules;
	if (deduction === deductionAnswers.gross) return 0;
	if (deduction === deductionAnswers.unregistered) return scheme.unregisteredRate;
	return scheme.registeredRate;
}
