import { describe, expect, it, vi } from 'vitest';
import { activeProjectsOf } from './activeScope';
import { isProjectWithinScope, isTodoInScope } from './companyScope';
import type { SupabaseClient } from '@supabase/supabase-js';

vi.mock('$lib/server/projects/getSetAsideProjectIds', () => ({ getSetAsideProjectIds: async () => ['lifecv'] }));

const supabase = {} as SupabaseClient;
const everyCompany = { projectIds: ['ybt', 'lifecv'], organisation: null };

describe('activeProjectsOf', () => {
	it('takes the projects on hold or closed out of the scope, and nothing on them slips back in', async () => {
		const scope = await activeProjectsOf(supabase, everyCompany);
		const todoOnLifeCv = { projectId: 'lifecv', organisationId: null };
		expect(scope.projectIds).toEqual(['ybt']);
		expect([isProjectWithinScope('lifecv', scope), isProjectWithinScope('ybt', scope)]).toEqual([false, true]);
		expect(isTodoInScope(todoOnLifeCv, scope)).toBe(false);
	});
});
