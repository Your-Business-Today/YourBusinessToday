import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import type { ChecklistAnswers } from '../checklistAnswers';
import { checklistBasisFor, type TypedRefundFigures } from '../checklistBasis';
import type { ExpenseAmounts, ExpenseItemId } from './expenseItems';
import { expensesClaimFor, type ExpensesClaim } from './expensesClaim';

export type PaySource = 'refundCheck' | 'payBracket' | 'guess';

export type ExpensesEstimate = { claim: ExpensesClaim; pay: number; paySource: PaySource };

export type TypedExpenses = { amounts: ExpenseAmounts; itemsShown: ExpenseItemId[]; miles: number };

/** What the costs typed in save, on the pay the refund check or the checklist answers give. */
export function expensesEstimateFor(
	expenses: TypedExpenses,
	answers: ChecklistAnswers,
	typed: TypedRefundFigures,
	rules: TaxYearRules
): ExpensesEstimate {
	const { pay, isPayTyped } = checklistBasisFor(answers, typed, rules);
	const claim = expensesClaimFor({ ...expenses, pay }, rules);
	return { claim, pay, paySource: paySourceFor(isPayTyped, answers) };
}

function paySourceFor(isPayTyped: boolean, answers: ChecklistAnswers): PaySource {
	if (isPayTyped) return 'refundCheck';
	if (answers.payBracket !== undefined) return 'payBracket';
	return 'guess';
}
