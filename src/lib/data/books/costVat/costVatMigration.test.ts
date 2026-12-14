import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { everyLineVatRate } from '$lib/data/vat/lineVatRates';
import { SystemAccounts } from '../systemAccounts';

const { vatReclaimable } = SystemAccounts;
const migration = readFileSync('migrations/0440_books_cost_vat.sql', 'utf8');

describe('migration 0440, the VAT each cost keeps', () => {
	it('holds the same rates as the line rates, and leaves every cost already kept carrying none', () => {
		const ratesInSql = everyLineVatRate.map((rate) => `'${rate}'`).join(', ');
		expect(migration).toContain(`check (vat_rate in (${ratesInSql}))`);
		expect(migration).toContain("vat_rate text not null default 'none'");
		expect(migration).toContain('vat_amount numeric(12, 2) not null default 0');
		expect(migration).toContain('check (vat_amount < amount)');
	});

	it('keeps the VAT in the recording step, checked against what the journal reclaims', () => {
		expect(migration).toContain('create or replace function public.record_books_expense(');
		expect(migration).toContain("(cost_vat ->> 'reclaimed_on_account_id')::uuid");
		expect(migration).toContain(`VAT reclaimable (${vatReclaimable.code})`);
	});
});
