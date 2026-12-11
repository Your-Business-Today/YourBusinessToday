import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { organisationModules } from '$lib/data/organisationModules';

const migration = readFileSync('migrations/0337_company_deadlines.sql', 'utf8');
const quotedList = (values: readonly string[]) => values.map((value) => `'${value}'`).join(', ');

describe('migration 0337, Deadlines and the dates Companies House holds for each organisation', () => {
	it('lets every module be switched on, deadlines among them', () => {
		expect(migration).toContain(`check (module in (${quotedList(organisationModules)}))`);
	});

	it("lets the organisation's people read the dates by the module rule, and the app write nothing", () => {
		expect(migration).toContain("for select using (public.can_use_organisation_module(organisation_id, 'deadlines'))");
		expect(migration).not.toMatch(/for (insert|update|all)\b/);
	});

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => {
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
		expect(migration).not.toMatch(/\bdelete from\b|\bupdate public\./);
		expect(migration).toContain("set local lock_timeout = '5s';");
	});
});
