import './booksJewelStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import {
	accountIdOfCode, holdDraftInvoice, invoiceId, journalsOfKind, postedLines, projectsId, runOnTheLedger as run, salesId, writesTo
} from './booksInvoicePostingWorld.fixture';

function chargeVatOnFirstLine(): void {
	const [first] = ledgerTables.books_invoice_lines;
	Object.assign(first, { vat_rate: 'standard', vat_percent: 20 });
}

describe('issuing and voiding an invoice that charges VAT', () => {
	beforeEach(() => {
		booksStanding.switchedOn = ['books'];
		holdDraftInvoice();
		chargeVatOnFirstLine();
	});

	it('posts the total with its VAT to trade debtors, the sale before VAT to income, and the VAT to what is owed to HMRC', async () => {
		const answer = await run('issue_invoice', { invoiceId });
		expect(answer).toContain('owes £1,220.50');
		const vatOwedId = accountIdOfCode('2250');
		const opened = writesTo('books_ledger_accounts').map((write) => write.row);
		expect(opened).toContainEqual(expect.objectContaining({ code: '2250', name: 'VAT owed to HMRC', account_type: 'liability', is_system: true }));
		const [sale] = journalsOfKind('invoice');
		expect(postedLines(sale.id)).toEqual([
			{ accountId: accountIdOfCode('1100'), costCentreId: null, debit: 1220.5, credit: 0 },
			{ accountId: salesId, costCentreId: null, debit: 0, credit: 1000 },
			{ accountId: salesId, costCentreId: projectsId, debit: 0, credit: 20.5 },
			{ accountId: vatOwedId, costCentreId: null, debit: 0, credit: 200 }
		]);
	});

	it('takes the VAT owed back off when the invoice is voided', async () => {
		await run('issue_invoice', { invoiceId });
		await run('void_invoice', { invoiceId });
		const [reversal] = journalsOfKind('invoice_void');
		expect(postedLines(reversal.id)).toContainEqual({ accountId: accountIdOfCode('2250'), costCentreId: null, debit: 200, credit: 0 });
	});

	it('opens no VAT account for an invoice that charges no VAT', async () => {
		holdDraftInvoice();
		await run('issue_invoice', { invoiceId });
		const opened = writesTo('books_ledger_accounts').map((write) => write.row as { code: string });
		const codes = opened.map(({ code }) => code);
		expect(codes).not.toContain('2250');
	});
});
