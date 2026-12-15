import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { everyBooksVatRate } from './lineVatRates';

const migration = readFileSync('migrations/0441_books_reverse_charge.sql', 'utf8');

describe('migration 0441, the construction reverse charge', () => {
	it('lets every line and bill in the books carry the same rates as the books do', () => {
		const ratesInSql = everyBooksVatRate.map((rate) => `'${rate}'`).join(', ');
		for (const table of ['books_invoice_lines', 'books_billing_schedule_lines', 'books_expenses']) {
			expect(migration).toContain(`add constraint ${table}_vat_rate_check check (vat_rate in (${ratesInSql}))`);
		}
	});

	it('expects a reverse charge cost to post its VAT both reclaimed and owed', () => {
		expect(migration).toContain("(cost_vat ->> 'owed_on_account_id')::uuid");
		expect(migration).toContain('expected_debits := amount + (case when is_reverse_charge then kept_vat_amount else 0 end);');
	});
});
