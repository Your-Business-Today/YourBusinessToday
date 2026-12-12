import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectDeadlinesModuleReadOnly, expectMigrationOnlyAdds } from '$lib/server/companyDeadlines/deadlinesMigration.fixture';
import { privacyRecordKinds, privacyRecordLimits } from '$lib/data/privacyNotice/privacyRecordKinds';
import { tablesKeptByOrganisation } from '$lib/server/organisationExport/tablesKeptByOrganisation';
import { privacyTables } from './keptPrivacyNotice';

const migration = readFileSync('migrations/0357_privacy_notice.sql', 'utf8');

describe('migration 0357, the privacy notice', () => {
	it('holds the kinds of record the rules know, and what is said of each as long as the rules allow', () => {
		expect(migration).toContain(`check (record_kind in (${privacyRecordKinds.map((kind) => `'${kind}'`).join(', ')}))`);
		expect(migration).toContain(`check (char_length(retention) <= ${privacyRecordLimits.longestRetention})`);
		expect(migration).toContain(`check (char_length(shared_with) <= ${privacyRecordLimits.longestSharedWith})`);
	});

	it('keeps one privacy notice document for each organisation', () => {
		expect(migration).toContain('organisation_id uuid primary key references public.organisations (id) on delete cascade');
	});

	it("lets the organisation's people read it by the module rule, and the app write nothing", () => expectDeadlinesModuleReadOnly(migration));

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));

	it.each(Object.values(privacyTables))("keeps %s in the organisation's export", (table) => {
		expect(tablesKeptByOrganisation).toContain(table);
	});
});
