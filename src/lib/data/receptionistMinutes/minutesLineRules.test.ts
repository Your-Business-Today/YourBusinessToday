import { describe, expect, it } from 'vitest';
import { validateNewBillingSchedule } from '$lib/data/books/billingScheduleRules';
import { notVatRegistered } from '$lib/data/vat/vatSetup';

const accountId = '00000000-0000-4000-8000-000000004000';
const customerId = '00000000-0000-4000-8000-000000004001';
const fees = { description: 'Monthly fees', quantity: 1, unitPrice: 300, incomeAccountId: accountId };
const minutes = { description: 'Receptionist minutes', quantity: 500, unitPrice: 0.2, incomeAccountId: accountId, buysReceptionistMinutes: true };
const schedule = {
	customerId,
	title: 'Monthly fees',
	frequency: 'monthly',
	nextInvoiceDate: '2027-01-01',
	covers: 'in_advance',
	sendsByItself: false
};

function linesOf(lines: unknown[]) {
	return validateNewBillingSchedule({ ...schedule, lines }, '2026-12-19', notVatRegistered);
}

describe('the line of a billing schedule that buys receptionist minutes', () => {
	it('is kept beside ordinary lines, which buy none', () => {
		const kept = linesOf([fees, minutes]);
		if (typeof kept === 'string') throw new Error(kept);
		expect(kept.lines.map((line) => line.buysReceptionistMinutes)).toEqual([false, true]);
	});

	it.each([
		['a part minute', [{ ...minutes, quantity: 1.5 }], 'Line 1 quantity, the minutes each invoice buys, is a whole number of minutes'],
		['more than one minutes line', [minutes, minutes], 'One line at most buys receptionist minutes'],
		['a price below zero', [{ ...fees, unitPrice: 3000 }, { ...minutes, unitPrice: -1 }], 'Line 2 unitPrice is the price of one minute'],
		['a flag that is not true or false', [{ ...fees, buysReceptionistMinutes: 'yes' }], 'Line 1 buysReceptionistMinutes is true or false.'],
		['more minutes than the ledger holds', [{ ...minutes, quantity: 1_000_001 }], 'is from 1 to 1000000 minutes']
	])('is refused by name for %s', (_case, lines, refusal) => {
		expect(linesOf(lines)).toContain(refusal);
	});
});
