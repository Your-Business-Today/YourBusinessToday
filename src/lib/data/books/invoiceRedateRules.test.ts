import { describe, expect, it } from 'vitest';
import { closedMonthRefusal, redatedDates, redateRefusal, type InvoiceForRedate } from './invoiceRedateRules';

const inv6: InvoiceForRedate = {
	printedNumber: 'INV-6',
	status: 'issued',
	total: 1500,
	amountPaid: 0,
	paymentCount: 0,
	issueDate: '2026-12-05',
	dueDate: '2026-12-19',
	hasBeenEmailed: false
};

describe('the rules of giving an invoice a new date', () => {
	it('moves the due date by the same number of days, backwards or forwards and across a month', () => {
		expect(redatedDates(inv6, '2026-11-30')).toEqual({ issueDate: '2026-11-30', dueDate: '2026-12-14' });
		expect(redatedDates(inv6, '2026-12-20')).toEqual({ issueDate: '2026-12-20', dueDate: '2027-01-03' });
	});

	it('lets an issued invoice never emailed and unpaid be given another real day', () => {
		expect(redateRefusal(inv6, '2026-11-30', null)).toBeNull();
		expect(redateRefusal(inv6, '2026-11-30', '2026-10')).toBeNull();
	});

	it('refuses, with the reason, an emailed invoice before anything else', () => {
		const emailed = { ...inv6, hasBeenEmailed: true };
		expect(redateRefusal(emailed, 'tomorrow', null)).toContain('has been emailed to the customer');
	});

	it('refuses a draft, paid or void invoice, and one with a payment', () => {
		expect(redateRefusal({ ...inv6, status: 'draft' }, '2026-11-30', null)).toBe('Invoice INV-6 is draft; only an issued invoice is given a new date.');
		expect(redateRefusal({ ...inv6, status: 'paid' }, '2026-11-30', null)).toContain('is paid');
		expect(redateRefusal({ ...inv6, status: 'void' }, '2026-11-30', null)).toContain('is void');
		expect(redateRefusal({ ...inv6, paymentCount: 1, amountPaid: 10 }, '2026-11-30', null)).toContain('has a payment recorded');
	});

	it('refuses a value that is not a day, and the day it is dated already', () => {
		expect(redateRefusal(inv6, 20261130, null)).toBe('newIssueDate is a date written as 2026-11-30.');
		expect(redateRefusal(inv6, '2026-12-05', null)).toBe('newIssueDate 2026-12-05 is the day invoice INV-6 is dated already.');
	});

	it('refuses when the invoice is dated, or would be dated, in a month the books are closed to', () => {
		expect(closedMonthRefusal(inv6, '2026-11-30', '2026-11')).toBe('The books are closed to November 2026, so invoice INV-6 cannot be dated in November 2026.');
		expect(closedMonthRefusal(inv6, '2027-01-04', '2026-12')).toBe(
			'The books are closed to December 2026, and invoice INV-6 is dated in December 2026, so its date stays as it is.'
		);
		expect(closedMonthRefusal(inv6, '2026-12-01', '2026-11')).toBeNull();
	});
});
