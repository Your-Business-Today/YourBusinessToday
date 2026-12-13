import { describe, expect, it, vi } from 'vitest';
import { projectReadActions } from './projectReadActions';
import { projectMembershipActions } from './projectMembershipActions';
import type { McpCaller } from '../resolveMcpCaller';

const { addedMembers, swopt } = vi.hoisted(() => ({
	addedMembers: [] as { projectId: string; accountId: string }[],
	swopt: { id: '76229685-335a-499e-bc28-f39480712f29', name: 'Swopt', ownerId: 'nigel', status: 'scoping' }
}));

vi.mock('$lib/server/projects/getProjectsForOwner', () => ({ getProjectsForOwner: async () => [] }));
vi.mock('$lib/server/members/getTeamProjects', () => ({ getTeamProjects: async () => [] }));
vi.mock('$lib/server/projectTypes/projectTypesOrNoneYet', () => ({ projectTypesOrNoneYet: async () => [] }));
vi.mock('$lib/server/projects/getAssignedTaskCounts', () => ({ getAssignedTaskCounts: async () => ({}) }));
vi.mock('$lib/server/projects/everyProject/getUnjoinedProjects', () => ({
	getUnjoinedProjects: async () => [
		{ id: swopt.id, name: 'Swopt', status: 'scoping', ownerName: 'Nigel Reilly', organisationId: null, organisationName: '' }
	]
}));
vi.mock('$lib/server/projects/getProject', () => ({
	getProject: async (_supabase: unknown, projectId: string) => (projectId === swopt.id ? swopt : null)
}));
vi.mock('$lib/server/members/addProjectMember', () => ({
	addProjectMember: async (_supabase: unknown, projectId: string, accountId: string) => {
		addedMembers.push({ projectId, accountId });
	}
}));

function callerWho(isAdmin: boolean): McpCaller {
	return { accountId: 'james', isAdmin, ownedProjectIds: [], memberProjectIds: [], supabase: {} } as unknown as McpCaller;
}

function actionNamed(name: string) {
	const found = [...projectReadActions, ...projectMembershipActions].find((action) => action.name === name);
	if (found === undefined) throw new Error(`No action named ${name}`);
	return found;
}

describe('an administrator and the projects they are not on', () => {
	it('lists every project an administrator is not on, after their own, saying how to join one', async () => {
		const answer = await actionNamed('list_projects').run(callerWho(true), {});
		expect(answer).toContain('Projects you are not on');
		expect(answer).toContain(`Swopt — Scoping, personal, owned by Nigel Reilly (id: ${swopt.id})`);
	});

	it('shows nobody else a project they are not on', async () => {
		const answer = await actionNamed('list_projects').run(callerWho(false), {});
		expect(answer).not.toContain('Swopt');
	});

	it('adds an administrator who asks to a project at once', async () => {
		const answer = await actionNamed('add_me_to_project').run(callerWho(true), { projectId: swopt.id });
		expect(answer).toBe('You are now on Swopt.');
		expect(addedMembers).toContainEqual({ projectId: swopt.id, accountId: 'james' });
	});

	it('refuses anyone who is not an administrator, and an id that is no project', async () => {
		expect(await actionNamed('add_me_to_project').run(callerWho(false), { projectId: swopt.id })).toContain('Only an administrator');
		expect(await actionNamed('add_me_to_project').run(callerWho(true), { projectId: 'swopt' })).toContain('must be an id');
	});
});
