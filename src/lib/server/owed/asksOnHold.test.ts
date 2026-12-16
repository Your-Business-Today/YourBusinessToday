import { describe, expect, it, vi } from 'vitest';
import { getWhatPersonOwes } from './whatPersonOwes';
import { splitByCompany } from './companyGroups';
import { owesWithin } from './owesWithin';
import { taskOn } from '$lib/server/projects/globalTask.fixture';
import type { CompanyScope } from './companyScope';
import type { SupabaseClient } from '@supabase/supabase-js';

const jewelPs = { id: 'jewel-ps', name: 'Jewel Property Serve' };
const portal = { id: 'jewel-ps-portal', name: 'Jewel PS Portal' };
const website = { id: 'jewel-ps-website', name: 'Jewel PS Website' };
const askOnHold = { id: 'ask-registers', projectId: portal.id, subjectTitle: 'Register workbooks' };

vi.mock('$lib/server/conversations/getQuestionsWaitingOn', () => ({ getQuestionsWaitingOn: async () => [askOnHold] }));
vi.mock('$lib/server/projects/getAssignedTasks', () => ({ getAssignedTasks: async () => [taskOn(portal, 'filing', 'Document filing')] }));
vi.mock('$lib/server/projects/getTasksToFollowUp', () => ({ getTasksToFollowUp: async () => [] }));
vi.mock('$lib/server/projects/getTasksNamingPerson', () => ({ getTasksNamingPerson: async () => [] }));
vi.mock('$lib/server/todos/getTodos', () => ({ getTodosOwnedBy: async () => [] }));
vi.mock('./tasksAtTheirMove', () => ({ getTasksAtTheirMove: async (_: unknown, __: unknown, assigned: unknown[]) => ({ assigned, followUps: [] }) }));
vi.mock('$lib/server/organisations/getOrganisationsOfProjects', () => ({
	getOrganisationsOfProjects: async (_: unknown, ids: string[]) => new Map(ids.map((id) => [id, jewelPs]))
}));

const supabase = {} as SupabaseClient;
const jeremy = { accountId: 'jeremy', accountIds: ['jeremy'], titleName: 'Jeremy' };
const everyActiveCompany: CompanyScope = {
	projectIds: [website.id],
	organisation: null,
	setAsideProjectIds: [portal.id],
	onHoldProjectIds: [portal.id]
};

describe('a project on hold, read with no company named', () => {
	it('keeps the ask still waiting on the person, and leaves the project’s other work out', async () => {
		const owes = await getWhatPersonOwes(supabase, jeremy, everyActiveCompany);
		expect(owes.questions.map((question) => question.id)).toEqual([askOnHold.id]);
		expect(owes.assigned).toEqual([]);
	});

	it('shows that ask under its company when the list is split company by company', async () => {
		const owes = await getWhatPersonOwes(supabase, jeremy, everyActiveCompany);
		const [jewelPsGroup] = await splitByCompany(supabase, everyActiveCompany);
		const jewelPsShare = owesWithin(owes, jewelPsGroup);
		expect(jewelPsShare.questions.map((question) => question.id)).toEqual([askOnHold.id]);
	});
});
