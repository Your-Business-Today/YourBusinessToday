import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { payAccountColumns } from '$lib/data/staff/payBooks/payAccounts';
import { payBooksTables } from './payBooksStorage';
import { organisationExportTables } from '$lib/server/organisationExport/organisationExportTables';

const migration = readFileSync('migrations/0365_staff_pay_accounts.sql', 'utf8');

describe('migration 0365, staff pay in the books', () => {
	it('keeps a column for every account the service chooses', () => {
		for (const column of Object.values(payAccountColumns))
			expect(migration).toContain(`${column} uuid not null references public.books_ledger_accounts (id)`);
	});

	it('posts a filing once and reverses a posting once', () => {
		expect(migration).toContain('version_id uuid not null unique');
		expect(migration).toContain('posting_id uuid not null unique');
	});

	it('lets directors alone read it, lets the app write nothing, and drops nothing', () => {
		expect(migration).toContain('public.can_read_staff_pay(');
		expect(migration).not.toMatch(/for (insert|update|delete|all)\b/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
	});

	it('is carried in the organisation export', () => {
		const exported = organisationExportTables.map((table) => table.tableName);
		for (const tableName of Object.values(payBooksTables)) expect(exported).toContain(tableName);
	});
});
