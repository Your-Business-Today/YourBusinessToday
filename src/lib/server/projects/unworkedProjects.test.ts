import { describe, expect, it } from 'vitest';
import { readBuildCandidates } from '$lib/server/buildModels/readBuildCandidates';
import { getAutocompleteRegister } from '$lib/server/autocomplete/getAutocompleteRegister';
import { unworkedProjectStatusList } from './unworkedProjects';
import type { SupabaseClient } from '@supabase/supabase-js';

type Filter = { table: string; column: string; operator: string; value: unknown };

function databaseRecordingNotFilters(filters: Filter[]): SupabaseClient {
	const answer = { data: [], error: null };
	const from = (table: string) => {
		const query: Record<string, unknown> = { then: (resolve: (value: unknown) => void) => resolve(answer) };
		for (const step of ['select', 'in', 'eq', 'neq', 'order']) query[step] = () => query;
		query.not = (column: string, operator: string, value: unknown) => {
			filters.push({ table, column, operator, value });
			return query;
		};
		query.limit = () => Promise.resolve(answer);
		return query;
	};
	return { from } as unknown as SupabaseClient;
}

describe('a project on hold or closed', () => {
	it('names both statuses in the list the queries leave out', () => {
		expect(unworkedProjectStatusList).toBe('(on_hold,closed)');
	});

	it('leaves the build queue and next_buildable_task, which both read the build candidates', async () => {
		const filters: Filter[] = [];
		await readBuildCandidates(databaseRecordingNotFilters(filters), ['project-1']);
		expect(filters).toContainEqual({ table: 'tasks', column: 'project.status', operator: 'in', value: '(on_hold,closed)' });
	});

	it('leaves the autocomplete register', async () => {
		const filters: Filter[] = [];
		await getAutocompleteRegister(databaseRecordingNotFilters(filters), ['project-1']);
		expect(filters).toContainEqual({ table: 'projects', column: 'status', operator: 'in', value: '(on_hold,closed)' });
	});
});
