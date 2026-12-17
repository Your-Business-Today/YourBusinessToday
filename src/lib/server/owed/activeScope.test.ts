import { describe, expect, it, vi } from 'vitest';
import { activeProjectsOf } from './activeScope';
import { isAskOnScopeProjects, isProjectWithinScope, isTodoInScope } from './companyScope';
import type { SupabaseClient } from '@supabase/supabase-js';

vi.mock('$lib/server/projects/getSetAsideProjectIds', () => ({
	getSetAsideProjectIds: async () => ['lifecv', 'jewel-ps-portal'],
	getOnHoldProjectIds: async () => ['jewel-ps-portal']
}));

const supabase = {} as SupabaseClient;
const everyCompany = { projectIds: ['ybt', 'lifecv', 'jewel-ps-portal'], organisation: null };

describe('activeProjectsOf', () => {
	it('takes the projects on hold or closed out of the scope, and nothing on them slips back in', async () => {
		const scope = await activeProjectsOf(supabase, everyCompany);
		const todoOnLifeCv = { projectId: 'lifecv', organisationId: null };
		expect(scope.projectIds).toEqual(['ybt']);
		expect([isProjectWithinScope('lifecv', scope), isProjectWithinScope('ybt', scope)]).toEqual([false, true]);
		expect(isTodoInScope(todoOnLifeCv, scope)).toBe(false);
	});

	it('keeps an ask still waiting on someone on a project on hold, but not on a closed one', async () => {
		const scope = await activeProjectsOf(supabase, everyCompany);
		const askOnHold = { projectId: 'jewel-ps-portal' };
		const askOnClosed = { projectId: 'lifecv' };
		expect([isAskOnScopeProjects(askOnHold, scope), isAskOnScopeProjects(askOnClosed, scope)]).toEqual([true, false]);
		expect(isProjectWithinScope('jewel-ps-portal', scope)).toBe(false);
	});
});
