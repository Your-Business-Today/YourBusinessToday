import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectDeadlinesModuleReadOnly, expectMigrationOnlyAdds } from './deadlinesMigration.fixture';
import { deadlineMarkLimits } from '$lib/data/companyDeadlines/deadlineMarks';

const migration = readFileSync('migrations/0339_company_deadline_marks.sql', 'utf8');

describe('migration 0339, when each deadline was warned of and marked done', () => {
	it('holds a deadline key as long as the rules allow, one row per deadline and day', () => {
		expect(migration).toContain(`check (char_length(deadline_key) between 1 and ${deadlineMarkLimits.longestKey})`);
		expect(migration).toContain('primary key (organisation_id, deadline_key, due_on)');
	});

	it("lets the organisation's people read it by the module rule, and the app write nothing", () => expectDeadlinesModuleReadOnly(migration));

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));
});
