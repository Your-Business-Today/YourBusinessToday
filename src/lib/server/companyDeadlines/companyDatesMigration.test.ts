import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectDeadlinesModuleReadOnly, expectMigrationOnlyAdds } from './deadlinesMigration.fixture';
import { organisationModules } from '$lib/data/organisationModules';

const migration = readFileSync('migrations/0337_company_deadlines.sql', 'utf8');
const modulesUpToDeadlines = organisationModules.slice(0, organisationModules.indexOf('deadlines') + 1);
const quotedList = (values: readonly string[]) => values.map((value) => `'${value}'`).join(', ');

describe('migration 0337, Deadlines and the dates Companies House holds for each organisation', () => {
	it('lets every module up to deadlines be switched on, deadlines among them', () => {
		expect(migration).toContain(`check (module in (${quotedList(modulesUpToDeadlines)}))`);
	});

	it("lets the organisation's people read the dates by the module rule, and the app write nothing", () => expectDeadlinesModuleReadOnly(migration));

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));
});
