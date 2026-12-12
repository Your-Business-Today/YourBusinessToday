import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectMigrationOnlyAdds } from '$lib/server/companyDeadlines/deadlinesMigration.fixture';

const migration = readFileSync('migrations/0354_renewal_register_renewals.sql', 'utf8');

describe('migration 0354, renewing and clearing rows of the register', () => {
	it('names the row a renewal replaces, and lets each row be renewed once', () => {
		expect(migration).toContain('add column if not exists renews_id uuid references public.renewal_register_entries (id)');
		expect(migration).toContain('on public.renewal_register_entries (renews_id) where renews_id is not null');
		expect(migration).toContain('create unique index if not exists');
	});

	it('keeps when and by whom a row was cleared, rather than deleting it', () => {
		expect(migration).toContain('add column if not exists cleared_at timestamptz');
		expect(migration).toContain('add column if not exists cleared_by uuid');
	});

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));
});
