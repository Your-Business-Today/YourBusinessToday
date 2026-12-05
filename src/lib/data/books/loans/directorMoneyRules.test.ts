import { describe, expect, it } from 'vitest';
import { directorMoneyAsIncomeRefusal, isNamedIn } from './directorMoneyRules';

const jamesLoan = { personName: 'James Beadle', relationship: 'director' as const, accountCode: '2300', accountName: 'Loan account: James' };

describe('money a director pays in', () => {
	it('is recognised by the surname as the bank prints it', () => {
		expect(isNamedIn('BEADLE EM & GJ', 'James Beadle')).toBe(true);
		expect(isNamedIn('JEWEL BESPOKE BUILD', 'James Beadle')).toBe(false);
	});

	it('is refused as income, naming the loan account it goes to', () => {
		const posting = { counterparty: 'BEADLE EM & GJ', accountType: 'income' as const, amountShown: '£500.00' };
		expect(directorMoneyAsIncomeRefusal(posting, [jamesLoan])).toContain('match it to their loan account, 2300 Loan account: James');
	});

	it('may go to any account that is not income, and money from others may be income', () => {
		expect(directorMoneyAsIncomeRefusal({ counterparty: 'BEADLE', accountType: 'liability', amountShown: '£5.00' }, [jamesLoan])).toBeNull();
		expect(directorMoneyAsIncomeRefusal({ counterparty: 'STRIPE', accountType: 'income', amountShown: '£5.00' }, [jamesLoan])).toBeNull();
	});

	it('of someone who is neither a director nor a shareholder is not held back', () => {
		const lender = { ...jamesLoan, relationship: 'other' as const };
		expect(directorMoneyAsIncomeRefusal({ counterparty: 'BEADLE', accountType: 'income', amountShown: '£5.00' }, [lender])).toBeNull();
	});
});
