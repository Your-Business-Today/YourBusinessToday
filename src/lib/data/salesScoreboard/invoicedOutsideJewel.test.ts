import { describe, expect, it } from 'vitest';
import { invoicedOutsideJewel, isJewelCustomer } from './invoicedOutsideJewel';

const week = { monday: '2026-11-30', sunday: '2026-12-06', startsAt: '2026-11-30T00:00:00.000Z', endsAt: '2026-12-07T00:00:00.000Z' };

const invoices = [
	{ id: 'jewel-fees', issueDate: '2026-12-01', customerName: 'Jewel Passive Fire Protection Ltd' },
	{ id: 'florist-this-week', issueDate: '2026-12-02', customerName: "Amy's Florist" },
	{ id: 'electrician-before', issueDate: '2026-11-10', customerName: 'Anything Electrical' },
	{ id: 'electrician-after', issueDate: '2026-12-08', customerName: 'Anything Electrical' }
];

const lines = [
	{ invoiceId: 'jewel-fees', quantity: 1, unitPrice: 5000 },
	{ invoiceId: 'florist-this-week', quantity: 2, unitPrice: 500.25 },
	{ invoiceId: 'electrician-before', quantity: 1, unitPrice: 1000 },
	{ invoiceId: 'electrician-after', quantity: 1, unitPrice: 999 }
];

describe('money invoiced outside Jewel', () => {
	it('counts the week and everything up to its Sunday, leaving out Jewel and anything dated after', () => {
		expect(invoicedOutsideJewel(invoices, lines, week)).toEqual({ week: 1000.5, toDate: 2000.5 });
	});

	it('knows a Jewel company by its name, whatever its case', () => {
		expect(isJewelCustomer('JEWEL ENTERPRISES')).toBe(true);
		expect(isJewelCustomer('Prentice Glass')).toBe(false);
	});
});
