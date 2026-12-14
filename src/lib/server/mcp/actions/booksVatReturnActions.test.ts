import './booksJewelStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables } from './booksLedgerDatabase.fixture';
import { journalsOfKind, organisationId, runOnTheLedger as run } from './booksInvoicePostingWorld.fixture';
import { holdChartForCosts, softwareId } from './booksExpenseWorld.fixture';

const accounts = {
	debtors: { code: '1100', name: 'Trade debtors', account_type: 'asset' },
	reclaimable: { code: '1400', name: 'VAT reclaimable from HMRC', account_type: 'asset' },
	creditors: { code: '2100', name: 'Trade creditors', account_type: 'liability' },
	owed: { code: '2250', name: 'VAT owed to HMRC', account_type: 'liability' },
	sales: { code: '4000', name: 'Sales', account_type: 'income' },
	software: { code: '6100', name: 'Software', account_type: 'expense' }
};
type Account = (typeof accounts)[keyof typeof accounts];
type Posting = readonly [string, string, Account, number, number];

const quarter = { periodStart: '2026-07-01', periodEnd: '2026-09-30' };

/** A sale of £1,000 with £200 VAT, a reverse charge bill of £2,000 and a bill of £300 with £60 VAT, and a sale after the quarter. */
function holdTheQuarter(): void {
	holdChartForCosts();
	ledgerTables.organisations = [{ id: organisationId, is_vat_registered: true, vat_number: 'GB123456789', default_vat_rate: 'standard' }];
	const posted: Posting[] = [
		['2026-07-10', 'invoice', accounts.debtors, 1200, 0], ['2026-07-10', 'invoice', accounts.sales, 0, 1000], ['2026-07-10', 'invoice', accounts.owed, 0, 200],
		['2026-08-05', 'expense', accounts.software, 2000, 0], ['2026-08-05', 'expense', accounts.reclaimable, 400, 0],
		['2026-08-05', 'expense', accounts.creditors, 0, 2000], ['2026-08-05', 'expense', accounts.owed, 0, 400],
		['2026-09-30', 'expense', accounts.software, 300, 0], ['2026-09-30', 'expense', accounts.reclaimable, 60, 0], ['2026-09-30', 'expense', accounts.creditors, 0, 360],
		['2026-10-01', 'invoice', accounts.debtors, 120, 0], ['2026-10-01', 'invoice', accounts.sales, 0, 100], ['2026-10-01', 'invoice', accounts.owed, 0, 20]
	];
	ledgerTables.books_journal_lines = posted.map(([day, kind, account, debit, credit], position) => ({
		id: `line-${position}`, account_id: `account-${account.code}`, cost_centre_id: null, debit, credit,
		books_journals: { journal_date: day, kind }, books_ledger_accounts: account
	}));
}

describe('the VAT return for a quarter', () => {
	beforeEach(() => {
		booksStanding.switchedOn = ['books'];
		holdTheQuarter();
	});

	it('works the nine boxes from the ledger, leaving out what was posted after the quarter', async () => {
		const answer = await run('read_vat_return', quarter);
		expect(answer).toContain('VAT return for 2026-07-01 to 2026-09-30, not marked filed');
		expect(answer).toContain('Box 1: VAT due on sales and other outputs, £600.00');
		expect(answer).toContain('Box 4: VAT reclaimed on purchases, £460.00');
		expect(answer).toContain('Box 5: Net VAT, £140.00, payable to HMRC');
		expect(answer).toContain('Box 6: Total sales before VAT, £1,000');
		expect(answer).toContain('Box 7: Total purchases before VAT, £2,300');
	});

	it('keeps the boxes when marked filed, and refuses a second return overlapping it', async () => {
		expect(await run('mark_vat_return_filed', quarter)).toContain('marked filed at 2026-12-14T10:00:00Z; the period is locked');
		expect(ledgerTables.books_vat_returns).toEqual([expect.objectContaining({ period_start: '2026-07-01', net_vat_due: 140, total_value_purchases_ex_vat: 2300 })]);
		expect(await run('list_vat_returns', {})).toContain('- 2026-07-01 to 2026-09-30: £140.00 paid to HMRC');
		expect(await run('mark_vat_return_filed', { periodStart: '2026-09-01', periodEnd: '2026-09-30' })).toContain('is filed already, and this period overlaps it');
	});

	it('refuses to post anything dated in a filed period, and posts nothing', async () => {
		await run('mark_vat_return_filed', quarter);
		const bill = { expenseDate: '2026-09-15', supplier: 'Dell', description: 'Laptop', amount: 1200, expenseAccountId: softwareId, vatRate: 'standard' };
		const answer = await run('record_expense', bill);
		expect(answer).toContain('The VAT return for 2026-07-01 to 2026-09-30 is filed, so nothing dated in it can be posted, changed or deleted.');
		expect(answer).not.toContain('could not be told');
		expect(journalsOfKind('expense')).toEqual([]);
	});

	it('marks filed only a period that has ended', async () => {
		const answer = await run('mark_vat_return_filed', { periodStart: '2099-01-01', periodEnd: '2099-03-31' });
		expect(answer).toContain('can be marked filed from the day after');
		expect(ledgerTables.books_vat_returns).toBeUndefined();
	});
});
