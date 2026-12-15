import './booksJewelStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables, ledgerWrites } from './booksLedgerDatabase.fixture';
import { accountIdOfCode, journalsOfKind, organisationId, postedLines, runOnTheLedger as run, writesTo } from './booksInvoicePostingWorld.fixture';
import { holdChartForCosts, softwareId } from './booksExpenseWorld.fixture';

const laptop = {
	expenseDate: '2026-11-05',
	supplier: 'Dell',
	description: 'Laptop',
	amount: 1200,
	expenseAccountId: softwareId
};

function registerForVat(): void {
	ledgerTables.organisations = [
		{
			id: organisationId,
			is_vat_registered: true,
			vat_number: 'GB123456789',
			default_vat_rate: 'standard'
		}
	];
}

describe('recording a supplier cost that carries VAT', () => {
	beforeEach(() => {
		booksStanding.switchedOn = ['books'];
		holdChartForCosts();
		registerForVat();
	});

	it('debits the cost before VAT, reclaims the VAT on VAT reclaimable, opened as a system account, and owes the whole bill', async () => {
		const answer = await run('record_expense', {
			...laptop,
			vatRate: 'standard'
		});
		expect(answer).toContain('- 5 Nov 2026: Dell, Laptop, £1,200.00 with £200.00 VAT at 20% reclaimed; 6100 Software; unpaid.');
		const opened = writesTo('books_ledger_accounts').map((write) => write.row);
		expect(opened).toContainEqual(
			expect.objectContaining({
				code: '1400',
				name: 'VAT reclaimable from HMRC',
				account_type: 'asset',
				is_system: true
			})
		);
		const [cost] = journalsOfKind('expense');
		expect(postedLines(cost.id)).toEqual([
			{ accountId: softwareId, costCentreId: null, debit: 1000, credit: 0 },
			{
				accountId: accountIdOfCode('1400'),
				costCentreId: null,
				debit: 200,
				credit: 0
			},
			{
				accountId: accountIdOfCode('2100'),
				costCentreId: null,
				debit: 0,
				credit: 1200
			}
		]);
		expect(ledgerTables.books_expenses[0]).toEqual(
			expect.objectContaining({
				amount: 1200,
				vat_rate: 'standard',
				vat_percent: 20,
				vat_amount: 200
			})
		);
	});

	it('keeps the VAT the bill shows when it is given', async () => {
		await run('record_expense', {
			...laptop,
			vatRate: 'standard',
			vatAmount: 199.99
		});
		expect(ledgerTables.books_expenses[0]).toEqual(expect.objectContaining({ vat_amount: 199.99 }));
	});

	it('posts a cost with no rate given as it always did, reclaiming nothing', async () => {
		await run('record_expense', laptop);
		const [cost] = journalsOfKind('expense');
		expect(postedLines(cost.id).map((line) => line.debit)).toEqual([1200, 0]);
		expect(ledgerTables.books_expenses[0]).toEqual(expect.objectContaining({ vat_rate: 'none', vat_amount: 0 }));
	});

	it('refuses VAT for books not registered, posting nothing', async () => {
		ledgerTables.organisations = [];
		expect(await run('record_expense', { ...laptop, vatRate: 'standard' })).toContain('the organisation is not VAT registered');
		expect(ledgerWrites).toEqual([]);
	});
});
