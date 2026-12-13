import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { expectMigrationOnlyAdds } from '$lib/server/companyDeadlines/deadlinesMigration.fixture';
import { projectErrorLimits, projectErrorStatuses } from '$lib/data/projectErrors/projectErrorRules';
import { projectErrorsTable } from './keptProjectErrors';
import { projectErrorKeysTable } from './projectErrorKeys';

const migration = readFileSync('migrations/0390_project_errors.sql', 'utf8');
const { longestWhatFailed, longestWhereFailed, longestRelease, longestSignedInRole } = projectErrorLimits;

describe('migration 0390, project errors', () => {
	it('holds each reported field as long as the rules allow', () => {
		expect(migration).toContain(`check (char_length(what_failed) between 1 and ${longestWhatFailed})`);
		expect(migration).toContain(`check (char_length(where_failed) between 1 and ${longestWhereFailed})`);
		expect(migration).toContain(`check (char_length(release) <= ${longestRelease})`);
		expect(migration).toContain(`check (char_length(signed_in_role) <= ${longestSignedInRole})`);
	});

	it('holds the statuses the rules allow', () => {
		const statuses = Object.values(projectErrorStatuses).map((status) => `'${status}'`).join(', ');
		expect(migration).toContain(`check (status in (${statuses}))`);
	});

	it('keeps one line for each error of a project, and one key for a project as its hash alone', () => {
		expect(migration).toContain(`create table if not exists public.${projectErrorsTable}`);
		expect(migration).toContain(`create table if not exists public.${projectErrorKeysTable}`);
		expect(migration).toContain('unique (project_id, fingerprint)');
		expect(migration).toContain("key_hash text not null check (key_hash ~ '^[0-9a-f]{64}$')");
	});

	it('lets only the service role count a report in, and the people on a project read its log', () => {
		expect(migration).toContain('to service_role;');
		expect(migration).toContain('for select using (public.can_reach_project(project_id))');
		expect(migration).not.toMatch(/for (insert|update|delete|all)\b/);
	});

	it('only adds: it drops no table or column, updates no row and gives up on a lock in seconds', () => expectMigrationOnlyAdds(migration));
});
