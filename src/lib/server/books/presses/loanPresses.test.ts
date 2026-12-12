import { describe, expect, it } from 'vitest';
import { loanAccountPresses, loanBudgetPresses } from './loanPresses';
import { pressParityOf } from './pressParity.fixture';

const typedNames = ['loanAccountId', 'personName', 'relationship', 'accountCode', 'loanBudgetId', 'budgetLineId', 'title', 'loanAmount'];
const moreTypedNames = ['repaidTo', 'monthlyRepayment', 'firstRepaymentMonth', 'notes', 'month', 'amount', 'purpose', 'expectedReturn'];
const spendTypedNames = ['spentOn', 'description', 'expenseId'];

function formHoldingEverything(): FormData {
	const form = new FormData();
	[...typedNames, ...moreTypedNames, ...spendTypedNames].forEach((name) => form.append(name, 'typed'));
	form.append('repaymentMonths', '24');
	return form;
}

describe('every loan press on the site', () => {
	const form = formHoldingEverything();

	it.each(Object.entries({ ...loanAccountPresses, ...loanBudgetPresses }))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('sends the number of repayments as the whole number typed, which the action counts', () => {
		expect(loanBudgetPresses.openLoanBudget.fieldsOf(form)).toMatchObject({ repaymentMonths: 24 });
	});

	it('closes and opens an account again by its id alone', () => {
		expect(loanAccountPresses.closeLoanAccount.fieldsOf(form)).toEqual({ loanAccountId: 'typed', isClosed: true });
		expect(loanAccountPresses.reopenLoanAccount.fieldsOf(form)).toEqual({ loanAccountId: 'typed', isClosed: false });
	});
});
