import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ideaActions } from './ideaActions';
import { findProjectsHeldAsIdeas } from '$lib/server/ideas/projectsHeldAsIdeas';
import { ideaHoldsProject, onlyItsPeoplePromote, projectAlreadyIdea } from '$lib/server/ideas/ideaWords';
import { tablesStandIn, type StandInRow } from '$lib/server/ideas/testing/tablesStandIn.fixture';
import type { McpCaller } from '../resolveMcpCaller';

const dogWalking = { id: 'dog-walking', name: 'Dog Walking Rota', description: 'Neighbours share the walks.', status: 'on_hold' };
const liveSite = { id: 'live-site', name: 'Harbour Site', description: '', status: 'building' };
const world = { ideas: [] as StandInRow[], projects: [] as StandInRow[], projectsMade: [] as StandInRow[] };

vi.mock('$lib/server/auth/getDisplayNameOf', () => ({ getDisplayNameOf: async () => 'Joe Bloggs' }));
vi.mock('$lib/server/projects/createProject', () => ({ createProject: async (_supabase: unknown, seed: StandInRow) => (world.projectsMade.push(seed), 'new-project') }));
vi.mock('$lib/server/projects/getProject', () => ({ getProject: async (_supabase: unknown, id: string) => world.projects.find((project) => project.id === id) ?? null }));

const supabase = () => tablesStandIn({ ideas: world.ideas, projects: world.projects });
const callerOn = (projectIds: string[]) => ({ accountId: 'joe', ownedProjectIds: projectIds, memberProjectIds: [], supabase: supabase() }) as unknown as McpCaller;
const joe = callerOn([dogWalking.id, liveSite.id]);

function run(name: string, input: StandInRow, caller = joe): Promise<string> {
	return ideaActions.find((action) => action.name === name)!.run(caller, input).then(String);
}

async function ideaIdAfter(name: string, input: StandInRow): Promise<string> {
	const answer = await run(name, input);
	return String(/ideaId ([\w-]+)\./.exec(answer)?.[1]);
}

describe('ideas over the connector', () => {
	beforeEach(() => {
		const { ideas, projects, projectsMade } = world;
		ideas.length = 0;
		projectsMade.length = 0;
		projects.splice(0, projects.length, { ...dogWalking }, { ...liveSite });
	});

	it('offers every action to staff alone', () => {
		ideaActions.forEach((action) => expect(action.audience).toBe('staff'));
	});

	it('keeps a new idea under whoever had it, and refuses one in no category', async () => {
		expect(await run('add_idea', { summary: 'A game of bait boats', category: 'boardgame' })).toContain('category must be one of');
		await run('add_idea', { summary: 'A game of bait boats', category: 'game' });
		expect(world.ideas).toMatchObject([{ summary: 'A game of bait boats', details: '', category: 'game', had_by: 'joe', had_by_name: 'Joe Bloggs', project_id: null }]);
		expect(await run('list_ideas', {})).toContain('A game of bait boats — Game, had by Joe Bloggs');
	});

	it('rewrites only what is given, and deletes an idea that holds no project', async () => {
		const ideaId = await ideaIdAfter('add_idea', { summary: 'A game of bait boats', details: 'Two players.', category: 'game' });
		await run('update_idea', { ideaId, category: 'app' });
		expect(world.ideas).toMatchObject([{ summary: 'A game of bait boats', details: 'Two players.', category: 'app' }]);
		expect(await run('delete_idea', { ideaId })).toBe('Idea deleted.');
		expect(world.ideas).toEqual([]);
	});

	it('moves only a project on hold, once, keeping its name and description as the idea', async () => {
		expect(await run('move_project_to_ideas', { projectId: liveSite.id, category: 'website' })).toBe('Only a project on hold moves to Ideas. Put "Harbour Site" on hold first.');
		expect(await run('move_project_to_ideas', { projectId: dogWalking.id, category: 'service' })).toContain('"Dog Walking Rota" moved to Ideas.');
		expect(world.ideas).toMatchObject([{ summary: 'Dog Walking Rota', details: 'Neighbours share the walks.', category: 'service', project_id: dogWalking.id }]);
		expect(await findProjectsHeldAsIdeas(supabase())).toEqual(new Set([dogWalking.id]));
		expect(await run('move_project_to_ideas', { projectId: dogWalking.id, category: 'service' })).toBe(projectAlreadyIdea);
	});

	it('never deletes an idea that holds a project, and promotes it back to the project it was, in Scoping', async () => {
		const ideaId = await ideaIdAfter('move_project_to_ideas', { projectId: dogWalking.id, category: 'service' });
		expect(await run('delete_idea', { ideaId })).toBe(ideaHoldsProject);
		expect(await run('promote_idea', { ideaId }, callerOn([]))).toBe(onlyItsPeoplePromote);
		expect(await run('promote_idea', { ideaId })).toContain('"Dog Walking Rota" is a project again, in Scoping');
		expect(world.projects[0]).toMatchObject({ id: dogWalking.id, status: 'scoping' });
		expect(await findProjectsHeldAsIdeas(supabase())).toEqual(new Set());
		expect(await run('list_ideas', {})).toContain('No ideas are waiting.');
	});

	it('keeps one idea for a project that moves to Ideas a second time', async () => {
		const ideaId = await ideaIdAfter('move_project_to_ideas', { projectId: dogWalking.id, category: 'service' });
		await run('promote_idea', { ideaId });
		world.projects[0].status = 'on_hold';
		expect(await ideaIdAfter('move_project_to_ideas', { projectId: dogWalking.id, category: 'app' })).toBe(ideaId);
		expect(world.ideas).toMatchObject([{ category: 'app', promoted_at: null }]);
	});

	it('promotes a new idea to a new project of the promoter, named by its summary', async () => {
		const ideaId = await ideaIdAfter('add_idea', { summary: 'A game of bait boats', details: 'Two players.', category: 'game' });
		expect(await run('promote_idea', { ideaId })).toBe('"A game of bait boats" is now a project of yours, in Scoping. projectId new-project.');
		expect(world.projectsMade).toMatchObject([{ name: 'A game of bait boats', description: 'Two players.', ownerId: 'joe' }]);
		expect(world.ideas).toMatchObject([{ project_id: 'new-project' }]);
	});
});
