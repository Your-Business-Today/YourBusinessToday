import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { everyVatRate } from './vatRates';

const migration = readFileSync('migrations/0359_organisation_vat.sql', 'utf8');

describe('migration 0359, the VAT section of an organisation', () => {
	it('holds the same rates as the VAT rates', () => {
		const ratesInSql = everyVatRate.map((rate) => `'${rate}'`).join(', ');
		expect(migration).toContain(`check (default_vat_rate in (${ratesInSql}))`);
	});

	it('leaves every organisation not registered until it says otherwise', () => {
		expect(migration).toContain('is_vat_registered boolean not null default false');
	});

	it('only adds', () => {
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
		expect(migration).not.toMatch(/\bdelete from\b|\bupdate public\./);
	});
});
