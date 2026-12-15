import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectOnlyAdditions, expectServerOnlyAndExported } from '$lib/server/testing/migrationExpectations';
import { tablesCreatedIn } from '$lib/server/testing/migrationStatements';

const migration = readFileSync('migrations/0480_ai_first_map_first_seen.sql', 'utf8');
const statements = migration.replace(/--.*$/gm, '');
const firstViewsTable = 'ai_first_map_first_views';

describe('the migration that keeps the day a business first sees its AI-first map', () => {
	it('creates the one table, read by the server alone and sent out with the organisation', () => {
		expect(tablesCreatedIn(statements)).toEqual([firstViewsTable]);
		expectServerOnlyAndExported(statements, [firstViewsTable]);
	});

	it('keeps one day per organisation, so a later viewing cannot move it', () => {
		expect(statements).toContain('organisation_id uuid primary key references public.organisations (id)');
	});

	it('only adds, runs twice safely and deletes nothing by a cascade', () => {
		expectOnlyAdditions(statements);
		expect(statements).toMatch(/^\s*begin;/);
		expect(statements).toMatch(/commit;\s*$/);
		expect(statements).not.toMatch(/on delete cascade/i);
	});
});
