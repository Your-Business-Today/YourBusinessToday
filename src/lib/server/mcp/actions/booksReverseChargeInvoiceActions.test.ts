import './booksJewelStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import {
	accountIdOfCode,
	holdDraftInvoice,
	invoiceId,
	journalsOfKind,
	postedLines,
	runOnTheLedger as run,
	writesTo
} from './booksInvoicePostingWorld.fixture';

function reverseChargeEveryLine(): void {
	for (const line of ledgerTables.books_invoice_lines) Object.assign(line, { vat_rate: 'reverse_standard', vat_percent: 0 });
}

describe('issuing an invoice under the construction reverse charge', () => {
	beforeEach(() => {
		booksStanding.switchedOn = ['books'];
		holdDraftInvoice();
		reverseChargeEveryLine();
	});

	it('owes the sale without VAT, owes HMRC nothing for it, and tells the customer what VAT they pay HMRC', async () => {
		const answer = await run('issue_invoice', { invoiceId });
		const [sale] = journalsOfKind('invoice');
		const debtors = postedLines(sale.id).find((line) => line.accountId === accountIdOfCode('1100'));
		expect(debtors).toEqual(expect.objectContaining({ debit: 1020.5 }));
		const opened = writesTo('books_ledger_accounts').map((write) => (write.row as { code: string }).code);
		expect(opened).not.toContain('2250');
		const read = await run('read_invoice', { invoiceId });
		expect(read).toContain('Reverse charge: the customer pays HMRC £204.10 of VAT, which this invoice does not charge');
		expect(answer).toContain('£1,000.00, no VAT charged (Reverse charge (construction), 20%)');
	});
});
