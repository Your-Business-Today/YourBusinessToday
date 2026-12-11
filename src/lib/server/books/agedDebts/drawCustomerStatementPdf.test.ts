import { describe, expect, it } from 'vitest';
import { extractText, getDocumentProxy } from 'unpdf';
import { emptyBands } from '$lib/data/books/agedDebts/ageBands';
import type { CustomerStatement } from '$lib/data/books/agedDebts/customerStatement';
import { drawCustomerStatementPdf } from './drawCustomerStatementPdf';

const statement: CustomerStatement = {
	asAt: '2026-12-11',
	seller: { name: 'Harbour Builders Ltd', address: '1 Quay Street', email: 'accounts@harbour.example', facts: [] },
	customer: { name: 'Acme Ltd', address: '2 Mill Lane', email: '', facts: [] },
	debts: {
		customerId: 'acme',
		customerName: 'Acme Ltd',
		invoices: [{ invoiceId: 'i1', customerId: 'acme', printedNumber: 'INV-7', issueDate: '2026-10-01', dueDate: '2026-10-31', owed: 250, band: 'days31to60' }],
		bands: { ...emptyBands(), days31to60: 250 },
		total: 250
	},
	howToPay: { instructions: '', bankFacts: [{ label: 'Sort code', value: '12-34-56' }], quote: 'the invoice numbers you are paying' }
};

describe('a customer statement as a PDF', () => {
	it('is in the seller’s name and lists the unpaid invoice, the bands and how to pay', async () => {
		const pdf = await drawCustomerStatementPdf(statement);
		const { text } = await extractText(await getDocumentProxy(pdf), { mergePages: true });
		['Harbour Builders Ltd', 'Acme Ltd', 'INV-7', '31 to 60 days: £250.00', 'Total owed: £250.00', 'Sort code: 12-34-56'].forEach((words) => expect(text).toContain(words));
	});
});
