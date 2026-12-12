import './booksYourBusinessTodayStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import { customerId, invoiceId, journalsOfKind, postedLines, runOnTheLedger, salesId } from './booksInvoicePostingWorld.fixture';
import { bankId, heldLine, holdBooksWithAStatement, lineIds, match, unmatch } from './booksBankMatchWorld.fixture';

const hostingInvoiceId = '00000000-0000-4000-8000-0000000d0002';
const statusOf = (id: string) => ledgerTables.books_invoices.find((invoice) => invoice.id === id)?.status;

async function holdASecondIssuedInvoice(): Promise<void> {
	const dates = { issue_date: '2026-11-02', due_date: '2026-12-02', reference: '', notes: '', issued_journal_id: null };
	ledgerTables.books_invoices.push({ id: hostingInvoiceId, customer_id: customerId, invoice_number: 7, status: 'draft', ...dates });
	const line = { invoice_id: hostingInvoiceId, description: 'Hosting', quantity: 1, unit_price: 179.5, vat_rate: 'none', vat_percent: 0, income_account_id: salesId, cost_centre_id: null, position: 0 };
	ledgerTables.books_invoice_lines.push({ id: 'hosting-line', ...line });
	await runOnTheLedger('issue_invoice', { invoiceId: hostingInvoiceId });
}

const twoShares = { invoicePayments: { payments: [{ invoiceId, amount: 841 }, { invoiceId: hostingInvoiceId, amount: 179.5 }] } };

describe('one bank line that paid several invoices', () => {
	beforeEach(async () => {
		booksStanding.switchedOn = ['books'];
		await holdBooksWithAStatement();
		await holdASecondIssuedInvoice();
	});

	it('pays each invoice its share in one journal into the bank, settling the one it pays in full', async () => {
		const answer = await match(lineIds.jewel, twoShares);
		expect(answer).toContain('as payments on invoice INV-6 from Jewel Bespoke Build (£841.00) and invoice INV-7 from Jewel Bespoke Build (£179.50)');
		const [payment] = journalsOfKind('invoice_payment');
		expect(postedLines(payment.id)[0]).toEqual({ accountId: bankId, costCentreId: null, debit: 1020.5, credit: 0 });
		expect(ledgerTables.books_invoice_payments.map((kept) => kept.amount)).toEqual([841, 179.5]);
		expect([statusOf(invoiceId), statusOf(hostingInvoiceId)]).toEqual(['issued', 'paid']);
		expect(heldLine(lineIds.jewel)).toEqual(expect.objectContaining({ matched_journal_id: payment.id, matched_as: 'invoice_payments' }));
	});

	it('refuses shares that do not add up to the line, posting nothing', async () => {
		const short = { invoicePayments: { payments: [{ invoiceId, amount: 800 }, { invoiceId: hostingInvoiceId, amount: 179.5 }] } };
		expect(await match(lineIds.jewel, short)).toContain('The payments come to £979.50 but the line is £1,020.50');
		expect(ledgerTables.books_invoice_payments).toEqual([]);
	});

	it('takes every payment back off its invoice when the match comes off', async () => {
		await match(lineIds.jewel, twoShares);
		expect(await unmatch(lineIds.jewel)).toContain('each invoice owes its share again');
		expect(ledgerTables.books_invoice_payments).toEqual([]);
		expect([statusOf(invoiceId), statusOf(hostingInvoiceId)]).toEqual(['issued', 'issued']);
		expect(heldLine(lineIds.jewel).matched_journal_id).toBeNull();
	});
});
