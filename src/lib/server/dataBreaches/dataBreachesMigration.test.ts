import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectDeadlinesModuleReadOnly, expectMigrationOnlyAdds } from '$lib/server/companyDeadlines/deadlinesMigration.fixture';
import { breachDecisions, dataBreachLimits } from '$lib/data/dataBreaches/dataBreachRules';
import { tablesKeptByOrganisation } from '$lib/server/organisationExport/tablesKeptByOrganisation';
import { breachTables } from './keptDataBreaches';

const migration = readFileSync('migrations/0356_data_breaches.sql', 'utf8');
const everyTable = Object.values(breachTables);

describe('migration 0356, the breach log', () => {
	it('holds each written field as long as the rules allow', () => {
		expect(migration).toContain(`check (char_length(what_happened) between 1 and ${dataBreachLimits.longestWhatHappened})`);
		expect(migration).toContain(`check (char_length(who_is_affected) between 1 and ${dataBreachLimits.longestWhoIsAffected})`);
		expect(migration).toContain(`check (char_length(correction) between 1 and ${dataBreachLimits.longestCorrection})`);
		expect(migration).toContain(`check (char_length(reason) between 1 and ${dataBreachLimits.longestReason})`);
		expect(migration).toContain(`check (char_length(recorded_by_name) between 1 and ${dataBreachLimits.longestName})`);
	});

	it('holds the decisions the rules allow, and when the ICO was told exactly when it was reported', () => {
		expect(migration).toContain(`check (decision in (${breachDecisions.map((decision) => `'${decision}'`).join(', ')}))`);
		expect(migration).toContain("check ((decision = 'reported') = (told_ico_at is not null))");
	});

	it.each(everyTable)('never lets a row of %s be changed or deleted', (table) => {
		expect(migration).toContain(`before update or delete on public.${table}`);
		expect(migration).toContain(`create table if not exists public.${table}`);
	});

	it("lets the organisation's people read it by the module rule, and the app write nothing", () => expectDeadlinesModuleReadOnly(migration));

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));

	it.each(everyTable)("keeps %s in the organisation's export", (table) => {
		expect(tablesKeptByOrganisation).toContain(table);
	});
});
