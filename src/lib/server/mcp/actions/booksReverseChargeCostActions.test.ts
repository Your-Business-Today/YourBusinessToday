import './booksJewelStandingMocks';
import { beforeEach, describe, expect, it } from 'vitest';
import { booksStanding } from './booksStanding.fixture';
import { ledgerTables } from './booksLedgerDatabase.fixture';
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

describe('recording a supplier bill under the construction reverse charge', () => {
	beforeEach(() => {
		booksStanding.switchedOn = ['books'];
		holdChartForCosts();
		registerForVat();
	});

	it('under the reverse charge owes the supplier the cost alone and leaves VAT owed and reclaimable both up by its VAT', async () => {
		const answer = await run('record_expense', { ...laptop, amount: 5000, vatRate: 'reverse_standard' });
		expect(answer).toContain('£5,000.00 with £1,000.00 VAT at RC 20% reclaimed');
		const [cost] = journalsOfKind('expense');
		expect(postedLines(cost.id)).toEqual([
			{ accountId: softwareId, costCentreId: null, debit: 5000, credit: 0 },
			{ accountId: accountIdOfCode('1400'), costCentreId: null, debit: 1000, credit: 0 },
			{ accountId: accountIdOfCode('2100'), costCentreId: null, debit: 0, credit: 5000 },
			{ accountId: accountIdOfCode('2250'), costCentreId: null, debit: 0, credit: 1000 }
		]);
		expect(ledgerTables.books_expenses[0]).toEqual(expect.objectContaining({ amount: 5000, vat_rate: 'reverse_standard', vat_amount: 1000 }));
	});
});
