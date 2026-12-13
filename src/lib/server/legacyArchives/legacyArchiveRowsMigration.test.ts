import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const migration = readFileSync('migrations/0371_legacy_archive_rows.sql', 'utf8');
const statements = migration.replace(/--.*$/gm, '');

describe('the legacy archive rows migration', () => {
	it('adds a table and two columns of its own, and never lets a row go with its table', () => {
		const created = [...statements.matchAll(/create table if not exists public\.(\w+)/g)].map((match) => match[1]);
		expect(created).toEqual(['legacy_archive_rows']);
		expect(statements).toContain('add column if not exists loaded_row_count');
		expect(statements).toContain('add column if not exists rows_loaded_at');
		expect(statements).not.toMatch(/\bdrop (table|column)\b|on delete cascade/);
	});

	it('keys a row by its table and its place, so a row is never loaded twice', () => {
		expect(statements).toContain('primary key (archive_table_id, row_number)');
		expect(statements).toContain('on conflict (archive_table_id, row_number) do nothing');
	});

	it('lets people on the project only read the rows, and the server alone load them', () => {
		expect(statements).toContain('alter table public.legacy_archive_rows enable row level security;');
		const policies = statements.split('create policy').slice(1);
		for (const policy of policies) expect(policy).toMatch(/for select using/);
		expect(statements).toContain('revoke all on function public.load_legacy_archive_rows(uuid, bigint, jsonb, boolean) from public, anon, authenticated;');
		expect(statements).toContain('grant execute on function public.load_legacy_archive_rows(uuid, bigint, jsonb, boolean) to service_role;');
	});
});
