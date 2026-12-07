import { expect } from 'vitest';

const createdTablePattern = /create table if not exists public\.(\w+)/g;

/** The tables a migration's statements create, in the order it creates them. */
export function tablesCreatedIn(statements: string): string[] {
	return [...statements.matchAll(createdTablePattern)].map((match) => match[1]);
}

/** Every policy a migration's statements create on one table. */
export function policiesIn(statements: string, table: string): string[] {
	return statements.split('create policy').slice(1).filter((policy) => policy.includes(`on public.${table}\n`));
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
