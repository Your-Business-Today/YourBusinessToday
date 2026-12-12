import { describe, expect, it } from 'vitest';
import { describeInvoiceInFull } from './describeInvoices';
import type { InvoiceInFull } from '$lib/server/books/invoices';

const namings = { invoicePrefix: 'INV-', customerNames: new Map([['acme', 'Acme']]), accountNames: new Map([['sales', '4000 Sales']]), costCentreNames: new Map() };

const line = { incomeAccountId: 'sales', costCentreId: null, quantity: 1 };

const invoice: InvoiceInFull = {
	id: 'invoice-1',
	invoiceNumber: 7,
	status: 'draft',
	customerId: 'acme',
	issueDate: '2026-12-12',
	dueDate: '2027-01-11',
	reference: '',
	notes: '',
	lines: [
		{ ...line, id: 'one', description: 'Website build', unitPrice: 1000, amount: 1000, vat: 200, gross: 1200, vatRate: 'standard', vatPercent: 20 },
		{ ...line, id: 'two', description: 'Postage', unitPrice: 10, amount: 10, vat: 0, gross: 10, vatRate: 'none', vatPercent: 0 }
	],
	net: 1010,
	vat: 200,
	total: 1210,
	amountPaid: 0,
	payments: [],
	paymentCount: 0
};

describe('an invoice that charges VAT, as a person’s Claude reads it', () => {
	const lines = describeInvoiceInFull(invoice, namings).split('\n');

	it('gives the VAT of each line that carries it, and none on a line that carries none', () => {
		expect(lines).toContain('- Website build: 1 × £1,000.00 = £1,000.00, VAT £200.00 (Standard rate, 20%); income account 4000 Sales');
		expect(lines).toContain('- Postage: 1 × £10.00 = £10.00; income account 4000 Sales');
	});

	it('splits the total before VAT from the VAT, and owes the total with VAT', () => {
		expect(lines).toContain('Before VAT £1,010.00, VAT £200.00');
		expect(lines).toContain('Total £1,210.00, not owed until it is issued');
	});
});
