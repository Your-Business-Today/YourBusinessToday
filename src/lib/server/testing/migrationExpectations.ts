import { expect } from 'vitest';
import { tablesKeptByOrganisation } from '$lib/server/organisationExport/tablesKeptByOrganisation';

/** A migration that only adds: no table or column dropped, no row deleted or updated. */
export function expectOnlyAdditions(statements: string): void {
	expect(statements).not.toMatch(/\bdrop (table|column)\b/);
	expect(statements).not.toMatch(/\bdelete from\b/);
	expect(statements).not.toMatch(/\bupdate public\./);
}

/** Tables only the server reads, each going out with the organisation's data. */
export function expectServerOnlyAndExported(statements: string, tables: Iterable<string>): void {
	for (const table of tables) {
		expect(statements).toContain(`alter table public.${table} enable row level security;`);
		expect(tablesKeptByOrganisation).toContain(table);
	}
	expect(statements).not.toMatch(/create policy/);
}
