import { expect } from 'vitest';
import { policiesIn } from './migrationStatements';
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

/** Holds each table to row level security with one policy, a read, that carries every rule given, and the statements to no write from the app. */
export function expectReadOnlyUnder(rules: string[], statements: string, tables: string[]): void {
	for (const table of tables) {
		expect(statements).toContain(`alter table public.${table} enable row level security;`);
		const policies = policiesIn(statements, table);
		expect(policies).toHaveLength(1);
		expect(policies[0]).toContain('for select');
		for (const rule of rules) expect(policies[0]).toContain(rule);
	}
	expect(statements).not.toMatch(/for (?:insert|update|delete|all)/i);
}
