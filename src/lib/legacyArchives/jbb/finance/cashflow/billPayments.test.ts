import { describe, expect, it } from 'vitest';
import { outstandingGrossOf, outstandingNetOf, paidNetOf, roundAwayFromZero, settledFractionOf } from './billPayments';

describe('what a bill still owes', () => {
	it('rounds a half penny away from nought', () => {
		expect(roundAwayFromZero(1.005)).toBe(1.01);
		expect(roundAwayFromZero(-1.005)).toBe(-1.01);
	});

	it('reads a bill with no total as settled only when Xero calls it paid', () => {
		expect(settledFractionOf({ invoiceTotal: 0, amountDue: 0, invoiceStatus: 'paid' })).toBe(1);
		expect(settledFractionOf({ invoiceTotal: 0, amountDue: 0, invoiceStatus: 'AUTHORISED' })).toBe(0);
	});

	it('splits a part paid line into what was paid and what is still owed', () => {
		const fraction = settledFractionOf({ invoiceTotal: 120, amountDue: 30, invoiceStatus: 'AUTHORISED' });
		expect(fraction).toBe(0.75);
		expect(paidNetOf(100, fraction)).toBe(75);
		expect(outstandingNetOf(100, fraction)).toBe(25);
		expect(outstandingGrossOf(100, 20, fraction)).toBe(30);
	});

	it('owes the whole gross on an unpaid bill and nothing on a paid one', () => {
		expect(outstandingGrossOf(300, 60, 0)).toBe(360);
		expect(outstandingGrossOf(300, 60, 1)).toBe(0);
	});
});
