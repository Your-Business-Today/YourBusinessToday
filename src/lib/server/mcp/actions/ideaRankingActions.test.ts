import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ideaActions } from './ideaActions';
import { ideaCannotMove } from '$lib/server/ideas/ideaWords';
import { tablesStandIn, type StandInRow } from '$lib/server/ideas/testing/tablesStandIn.fixture';
import type { McpCaller } from '../resolveMcpCaller';

const ideas: StandInRow[] = [];

vi.mock('$lib/server/auth/getDisplayNameOf', () => ({ getDisplayNameOf: async () => 'Joe Bloggs' }));
vi.mock('$lib/server/projects/createProject', () => ({ createProject: async () => 'new-project' }));
vi.mock('$lib/server/projects/getProject', () => ({ getProject: async () => null }));

const joe = { accountId: 'joe', ownedProjectIds: [], memberProjectIds: [], supabase: tablesStandIn({ ideas }) } as unknown as McpCaller;

function run(name: string, input: StandInRow): Promise<string> {
	return ideaActions.find((action) => action.name === name)!.run(joe, input).then(String);
}

async function add(summary: string, category: string): Promise<string> {
	const answer = await run('add_idea', { summary, category });
	return String(/ideaId ([\w-]+)\./.exec(answer)?.[1]);
}

const rankedSummaries = () => run('list_ideas', {}).then((answer) => answer.split('\n').slice(1).map((line) => /^\d+\. (.+?) —/.exec(line)?.[1]));

describe('ideas ranked by priority over the connector', () => {
	beforeEach(() => {
		ideas.length = 0;
	});

	it('puts each new idea at the bottom and lists them best first, numbered', async () => {
		await add('A racing game', 'game');
		await add('Dog Walking Rota', 'service');
		expect(await run('list_ideas', {})).toContain('1. A racing game — Game');
		expect(await rankedSummaries()).toEqual(['A racing game', 'Dog Walking Rota']);
	});

	it('moves an idea to the top, and within its category past the idea of that category above it', async () => {
		await add('A racing game', 'game');
		await add('Dog Walking Rota', 'service');
		const puzzleId = await add('A puzzle game', 'game');
		await run('move_idea', { ideaId: puzzleId, move: 'up', category: 'game' });
		expect(await rankedSummaries()).toEqual(['A puzzle game', 'A racing game', 'Dog Walking Rota']);
		expect(await run('list_ideas', { category: 'game' })).toContain('1. A puzzle game');
		await run('move_idea', { ideaId: puzzleId, move: 'down' });
		await run('move_idea', { ideaId: puzzleId, move: 'down' });
		expect(await rankedSummaries()).toEqual(['A racing game', 'Dog Walking Rota', 'A puzzle game']);
		expect(await run('move_idea', { ideaId: puzzleId, move: 'top' })).toContain('Idea moved.');
		expect(await run('read_idea', { ideaId: puzzleId })).toContain('1. A puzzle game');
	});

	it('refuses a move it cannot make, and one it does not know', async () => {
		const racingId = await add('A racing game', 'game');
		expect(await run('move_idea', { ideaId: racingId, move: 'up' })).toBe(ideaCannotMove);
		expect(await run('move_idea', { ideaId: racingId, move: 'sideways' })).toBe('move must be one of up, down, top.');
		expect(await run('move_idea', { ideaId: racingId, move: 'down', category: 'boardgame' })).toContain('category names no category of idea');
	});
});
