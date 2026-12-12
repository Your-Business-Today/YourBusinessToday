import { describe, expect, it } from 'vitest';
import { payPostingAmountsOf, payJournalLinesOf, reversedLinesOf } from './payPostingAmounts';
import { hmrcDueOn, pensionDueOn } from './payDueDays';
import { costAccountNames, payAccountNames, type PayAccounts } from './payAccounts';
import type { PayFigures } from '../pay/payFigures';

const priya: PayFigures = {
	gross: 3000,
	paye: 386.6,
	employeeNi: 153.84,
	employeePension: 120,
	studentLoan: 0,
	otherDeductions: 10.5,
	net: 2329.06,
	employerNi: 345.6,
	employerPension: 90
};

const refund: PayFigures = {
	...priya,
	gross: 500,
	paye: -100,
	employeeNi: 0,
	employeePension: 0,
	otherDeductions: 0,
	net: 600,
	employerNi: 0,
	employerPension: 0
};

const accounts = Object.fromEntries(payAccountNames.map((name) => [name, `${name}-account`])) as PayAccounts;

const debitsOf = (lines: { debit: number }[]) => lines.reduce((total, line) => total + Math.round(line.debit * 100), 0);
const creditsOf = (lines: { credit: number }[]) => lines.reduce((total, line) => total + Math.round(line.credit * 100), 0);

describe('the pay journal', () => {
	it('posts the costs as debits and what is owed as credits, and balances', () => {
		const amounts = payPostingAmountsOf([priya]);
		expect(amounts).toEqual({
			wages: 3000,
			employerNi: 345.6,
			employerPension: 90,
			netPay: 2329.06,
			hmrc: 886.04,
			pensionOwed: 210,
			otherDeductions: 10.5
		});
		const lines = payJournalLinesOf(amounts, accounts, costAccountNames);
		expect(lines.find((line) => line.accountId === 'wages-account')).toMatchObject({ debit: 3000, credit: 0 });
		expect(lines.find((line) => line.accountId === 'hmrc-account')).toMatchObject({ debit: 0, credit: 886.04 });
		expect(debitsOf(lines)).toBe(creditsOf(lines));
	});

	it('puts a negative sum on the other side, leaves out a zero, and still balances', () => {
		const lines = payJournalLinesOf(payPostingAmountsOf([priya, refund]), accounts, costAccountNames);
		expect(debitsOf(lines)).toBe(creditsOf(lines));
		const onlyRefund = payJournalLinesOf(payPostingAmountsOf([refund]), accounts, costAccountNames);
		expect(onlyRefund.find((line) => line.accountId === 'hmrc-account')).toMatchObject({ debit: 100, credit: 0 });
		expect(onlyRefund.some((line) => line.accountId === 'pensionOwed-account')).toBe(false);
	});

	it('is undone by its reversal, side for side', () => {
		const lines = payJournalLinesOf(payPostingAmountsOf([priya]), accounts, costAccountNames);
		const reversed = reversedLinesOf(lines);
		expect(debitsOf(reversed)).toBe(creditsOf(lines));
		expect(reversed[0]).toMatchObject({ debit: lines[0].credit, credit: lines[0].debit });
	});
});

describe('when pay is paid on', () => {
	it('pays HMRC on the 22nd after the tax month ends on the 5th', () => {
		expect(hmrcDueOn('2026-11-27', 'monthly')).toBe('2026-12-22');
		expect(hmrcDueOn('2026-12-05', 'monthly')).toBe('2026-12-22');
		expect(hmrcDueOn('2026-12-24', 'monthly')).toBe('2027-01-22');
	});

	it('pays HMRC quarterly on the 22nd after the tax quarter ends', () => {
		expect(hmrcDueOn('2026-11-27', 'quarterly')).toBe('2027-01-22');
		expect(hmrcDueOn('2027-01-04', 'quarterly')).toBe('2027-01-22');
	});

	it('pays the pension scheme on the 22nd of the month after', () => {
		expect(pensionDueOn('2026-12-24')).toBe('2027-01-22');
	});
});
