import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectDeadlinesModuleReadOnly, expectMigrationOnlyAdds } from './deadlinesMigration.fixture';
import { payePaymentChoices, vatPeriodChoices } from '$lib/data/companyDeadlines/taxRegistrations';

const migration = readFileSync('migrations/0338_company_tax_registrations.sql', 'utf8');
const quotedList = (values: readonly string[]) => values.map((value) => `'${value}'`).join(', ');

describe('migration 0338, what each organisation is registered for', () => {
	it('holds the same choices as the rules the site and the connector check', () => {
		expect(migration).toContain(`check (vat_periods in (${quotedList(vatPeriodChoices)}))`);
		expect(migration).toContain(`check (paye_payments in (${quotedList(payePaymentChoices)}))`);
	});

	it("lets the organisation's people read it by the module rule, and the app write nothing", () => expectDeadlinesModuleReadOnly(migration));

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));
});
