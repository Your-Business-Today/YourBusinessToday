import './booksJewelStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { moduleNotSwitchedOn } from '../organisationModuleGate';
import { ledgerTables, ledgerWrites } from './booksLedgerDatabase.fixture';
import { heldInvoice, holdDraftInvoice, invoiceId, journalsOfKind, postedLines, runOnTheLedger as run } from './booksInvoicePostingWorld.fixture';
import { nigelAccountId } from './booksLedgerCalls.fixture';

const redate = (newIssueDate: unknown) => run('redate_invoice', { invoiceId, newIssueDate });

async function holdIssuedInvoiceOfTheFifth(): Promise<void> {
	holdDraftInvoice();
	Object.assign(heldInvoice(), { issue_date: '2026-12-05', due_date: '2026-12-19' });
	await run('issue_invoice', { invoiceId });
	ledgerWrites.length = 0;
}

describe('changing the date of an issued invoice never emailed', () => {
	beforeEach(async () => {
		booksStanding.switchedOn = ['books'];
		await holdIssuedInvoiceOfTheFifth();
	});

	it('changes nothing for an organisation without Books', async () => {
		booksStanding.switchedOn = [];
		expect(await redate('2026-11-30')).toBe(moduleNotSwitchedOn('books'));
		expect(ledgerWrites).toEqual([]);
	});

	it('dates INV-6 30 Nov, due 14 Dec, reversing the sale on 5 Dec and posting it again on 30 Nov, keeping its number', async () => {
		const [sale] = journalsOfKind('invoice');
		const answer = await redate('2026-11-30');
		expect(answer).toContain("Invoice INV-6 is now dated 30 Nov 2026 and due 14 Dec 2026 in Jewel Enterprises's books; its sale on 5 Dec 2026 is reversed");
		expect(answer).toContain('Dated 30 Nov 2026, due 14 Dec 2026');
		expect(answer).toMatch(/Date changed \(kept in its history, never printed\):\n- .* by Nigel: dated 5 Dec 2026 to 30 Nov 2026, due 19 Dec 2026 to 14 Dec 2026/);
		const [, reversal, reissue] = journalsOfKind('invoice');
		expect(reversal).toEqual(expect.objectContaining({ journal_date: '2026-12-05', reverses_journal_id: sale.id }));
		expect(reissue).toEqual(expect.objectContaining({ journal_date: '2026-11-30', description: 'Invoice INV-6 to Jewel Bespoke Build', reverses_journal_id: null }));
		const swapped = postedLines(sale.id).map((line) => ({ ...line, debit: line.credit, credit: line.debit }));
		expect(postedLines(reversal.id)).toEqual(swapped);
		expect(postedLines(reissue.id)).toEqual(postedLines(sale.id));
		expect(heldInvoice()).toEqual(expect.objectContaining({ invoice_number: 6, status: 'issued', issue_date: '2026-11-30', due_date: '2026-12-14', issued_journal_id: reissue.id }));
		expect(ledgerTables.books_invoice_date_changes).toEqual([expect.objectContaining({ previous_issue_date: '2026-12-05', new_issue_date: '2026-11-30', changed_by_account_id: nigelAccountId, changed_by_name: 'Nigel' })]);
	});

	it('refuses an invoice that was emailed, telling the person to void it and raise it again', async () => {
		ledgerTables.books_invoice_sendings = [{ id: 'sent-1', invoice_id: invoiceId, sent_to: 'a@example.com', delivery: 'sent', sent_by: null, sent_at: '2026-12-05T09:00:00Z' }];
		expect(await redate('2026-11-30')).toBe('Nothing was posted. Invoice INV-6 has been emailed to the customer, so its date stays as it is; void it and raise it again on the right date.');
		expect(ledgerWrites).toEqual([]);
	});

	it('gives a new date to an invoice whose only sendings never went', async () => {
		ledgerTables.books_invoice_sendings = [{ id: 'tried-1', invoice_id: invoiceId, sent_to: 'a@example.com', delivery: 'failed', sent_by: null, sent_at: '2026-12-05T09:00:00Z' }];
		expect(await redate('2026-11-30')).toContain('Invoice INV-6 is now dated 30 Nov 2026');
	});

	it('refuses a draft, a paid or void invoice, and one with a payment recorded', async () => {
		ledgerTables.books_invoice_payments = [{ id: 'paid-1', invoice_id: invoiceId, paid_on: '2026-12-06', amount: 100 }];
		expect(await redate('2026-11-30')).toBe('Nothing was posted. Invoice INV-6 has a payment recorded against it, so its date stays as it is.');
		for (const status of ['draft', 'paid', 'void']) {
			heldInvoice().status = status;
			expect(await redate('2026-11-30')).toBe(`Nothing was posted. Invoice INV-6 is ${status}; only an issued invoice is given a new date.`);
		}
		expect(ledgerWrites.filter((write) => write.kind === 'rpc')).toEqual([]);
	});

	it('refuses a date that is not a day, or the day it is dated already', async () => {
		expect(await redate('30/11/2026')).toBe('Nothing was posted. newIssueDate is a date written as 2026-11-30.');
		expect(await redate('2026-11-31')).toBe('Nothing was posted. newIssueDate is not a day on the calendar; 2026-11-31 was given.');
		expect(await redate('2026-12-05')).toBe('Nothing was posted. newIssueDate 2026-12-05 is the day invoice INV-6 is dated already.');
		expect(ledgerWrites.filter((write) => write.kind === 'rpc')).toEqual([]);
	});

	it('refuses to date it in a month the books are closed to', async () => {
		ledgerTables.books_month_closes = [{ closed_to_month: '2026-11-01', closed_by_name: 'James', closed_at: '2026-12-01T09:00:00Z' }];
		expect(await redate('2026-11-30')).toBe('Nothing was posted. The books are closed to November 2026, so invoice INV-6 cannot be dated in November 2026.');
		expect(ledgerWrites.filter((write) => write.kind === 'rpc')).toEqual([]);
	});
});
