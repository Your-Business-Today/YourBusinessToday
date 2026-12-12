import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectDeadlinesModuleReadOnly, expectMigrationOnlyAdds } from '$lib/server/companyDeadlines/deadlinesMigration.fixture';
import { renewalEntryLimits, renewalHolders, renewalKinds } from '$lib/data/renewalsRegister/renewalEntryRules';
import { tablesKeptByOrganisation } from '$lib/server/organisationExport/tablesKeptByOrganisation';

const migration = readFileSync('migrations/0353_renewal_register_entries.sql', 'utf8');
const quotedChoices = (choices: readonly string[]) => choices.map((choice) => `'${choice}'`).join(', ');

describe('migration 0353, the register of everything that expires', () => {
	it('holds the kinds and holders the rules allow, and fields as long as the rules allow', () => {
		expect(migration).toContain(`check (kind in (${quotedChoices(renewalKinds)}))`);
		expect(migration).toContain(`check (holder in (${quotedChoices(renewalHolders)}))`);
		expect(migration).toContain(`check (char_length(title) between 1 and ${renewalEntryLimits.longestTitle})`);
		expect(migration).toContain(`check (char_length(supplier_name) <= ${renewalEntryLimits.longestSupplierName})`);
	});

	it("names the supplier exactly when the row is a supplier's", () => {
		expect(migration).toContain("check ((holder = 'ours') = (supplier_name = ''))");
	});

	it("lets the organisation's people read it by the module rule, and the app write nothing", () => expectDeadlinesModuleReadOnly(migration));

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));

	it("goes with the organisation's export", () => {
		expect(tablesKeptByOrganisation).toContain('renewal_register_entries');
	});
});
