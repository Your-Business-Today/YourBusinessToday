import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { everyLineVatRate } from './lineVatRates';

const migration = readFileSync('migrations/0360_books_line_vat.sql', 'utf8');

describe('migration 0360, the VAT each line is charged', () => {
	it('holds the same rates as the line rates, on both kinds of line', () => {
		const ratesInSql = everyLineVatRate.map((rate) => `'${rate}'`).join(', ');
		expect(migration.split(`check (vat_rate in (${ratesInSql}))`)).toHaveLength(3);
	});

	it('leaves every line already kept carrying no VAT', () => {
		expect(migration).toContain("vat_rate text not null default 'none'");
		expect(migration).toContain('vat_percent numeric(5, 2) not null default 0');
	});

	it('carries the VAT through every step that writes lines', () => {
		expect(migration).toContain('create or replace function public.replace_books_invoice_lines(');
		expect(migration).toContain('create or replace function public.replace_books_billing_schedule_lines(');
		expect(migration).toContain('line.position, line.vat_rate, line.vat_percent');
	});
});
