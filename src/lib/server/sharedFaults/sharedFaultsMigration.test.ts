import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectMigrationOnlyAdds } from '$lib/server/companyDeadlines/deadlinesMigration.fixture';

const migration = readFileSync('migrations/0401_shared_faults.sql', 'utf8');

describe('migration 0401, shared faults', () => {
	it('gives a task the shared fault it belongs to, found by an index', () => {
		expect(migration).toContain('alter table public.tasks add column if not exists shared_fault_id uuid;');
		expect(migration).toContain('create index if not exists tasks_by_shared_fault on public.tasks (shared_fault_id)');
	});

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));
});
