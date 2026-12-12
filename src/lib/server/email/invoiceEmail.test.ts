import { describe, expect, it } from 'vitest';
import type { InvoiceDocument } from '$lib/data/books/invoiceDocument';
import { invoiceEmailSubject, renderInvoiceEmail } from './invoiceEmail';

const party = { name: '', address: '', email: '', facts: [] };

const invoice: InvoiceDocument = {
	invoiceId: 'invoice-7',
	printedNumber: 'INV-7',
	status: 'issued',
	issueDate: '2026-12-01',
	dueDate: '2026-12-15',
	reference: 'PO 991',
	notes: 'Thank you for your business.',
	seller: { ...party, name: 'Your Business Today Ltd', address: '1 High Street\nLeeds', facts: [{ label: 'Company number', value: '16012345' }] },
	customer: { ...party, name: 'Acme <Builders> Ltd', email: 'ap@acme.example' },
	lines: [
		{ id: 'one', description: 'Monthly fees', quantity: 1, unitPrice: 5000, amount: 5000, vatRate: 'none' as const, vat: 0 },
		{ id: 'two', description: 'Hosting', quantity: 2, unitPrice: 50, amount: 100, vatRate: 'none' as const, vat: 0 }
	],
	total: 5100,
	amountPaid: 0,
	amountOwed: 5100,
	paidInFullOn: null,
	howToPay: { instructions: 'Pay by bank transfer.', bankFacts: [{ label: 'Sort code', value: '04-00-04' }], quote: 'INV-7' }
};

describe('the invoice email', () => {
	it('is subjected with the number, the seller, what is owed and when', () => {
		expect(invoiceEmailSubject(invoice)).toBe('Invoice INV-7 from Your Business Today Ltd: £5,100.00 due 15 December 2026');
		expect(invoiceEmailSubject({ ...invoice, status: 'paid', amountOwed: 0 })).toBe('Invoice INV-7 from Your Business Today Ltd: £5,100.00, paid in full');
	});

	it('holds every line, the total, the due date, the bank details and what to quote', () => {
		const html = renderInvoiceEmail({ document: invoice, portalUrl: null });
		for (const shown of ['Monthly fees', 'Hosting', '£5,000.00', '£5,100.00', '15 December 2026', '04-00-04', 'quote <strong>INV-7', 'PO 991', '16012345'])
			expect(html).toContain(shown);
		expect(html).toContain('1 &zwnj;High &zwnj;Street<br />Leeds');
		expect(html).toContain('attached as INV-7.pdf');
		expect(html).not.toContain('Billing on your portal');
	});

	it('prints the companies\' addresses and registered office so Gmail cannot make map links of them', () => {
		const registeredOffice = { label: 'Registered office', value: '2 Park Row, Leeds LS1 5HD' };
		const seller = { ...invoice.seller, facts: [registeredOffice] };
		const html = renderInvoiceEmail({ document: { ...invoice, seller }, portalUrl: null });
		expect(html).toContain('2 &zwnj;Park &zwnj;Row, &zwnj;Leeds &zwnj;LS1 &zwnj;5HD');
		expect(html).not.toContain('Park Row');
	});

	it('escapes what the books hold and links the portal when given', () => {
		const html = renderInvoiceEmail({ document: invoice, portalUrl: 'https://portal.example/portal/billing/invoices/invoice-7' });
		expect(html).toContain('Acme &lt;Builders&gt; Ltd');
		expect(html).toContain('href="https://portal.example/portal/billing/invoices/invoice-7"');
	});

	it('says a paid invoice is paid in full and asks for nothing on a void one', () => {
		expect(renderInvoiceEmail({ document: { ...invoice, status: 'paid', paidInFullOn: '2026-12-10' }, portalUrl: null })).toContain('Paid in full on');
		expect(renderInvoiceEmail({ document: { ...invoice, status: 'void' }, portalUrl: null })).not.toContain('How to pay');
	});

	it("prints, on an invoice that charges VAT, the seller's VAT number, each line's rate and VAT, and the VAT at each rate", () => {
		const vatNumber = { label: 'VAT number', value: 'GB123456789' };
		const seller = { ...invoice.seller, facts: [vatNumber] };
		const lines = [{ ...invoice.lines[0], vatRate: 'standard' as const, vat: 1000 }];
		const html = renderInvoiceEmail({ document: { ...invoice, seller, lines, total: 6000, amountOwed: 6000 }, portalUrl: null });
		for (const shown of ['GB123456789', 'Before VAT', 'VAT rate', '20%', '£1,000.00', 'VAT at 20% on £5,000.00', 'Total with VAT', '£6,000.00'])
			expect(html).toContain(shown);
	});
});
