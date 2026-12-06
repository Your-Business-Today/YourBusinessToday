import { beforeEach, describe, expect, it, vi } from 'vitest';
import { raiseNewsStory } from './raiseNewsStory';
import type { TodoPlace } from '$lib/server/todos/saveTodo';

const fernhill = '6f1c2d3e-0000-4000-8000-0000000000f1';
const storyId = '11111111-1111-4111-8111-111111111111';
const companyNotYetMigrated = { code: 'PGRST204' };

const news = vi.hoisted(() => ({ places: [] as TodoPlace[], holders: [] as string[], isCompanyColumnThere: true }));
vi.mock('./findNewsStory', () => ({
	findNewsStory: async () => ({ id: storyId, source: 'gov_uk', headline: 'Timber prices fall', link: 'https://www.gov.uk/timber', matchReason: '', note: '' })
}));
vi.mock('$lib/server/todos/companyTodoHolder', () => ({
	companyHeldBy: async (owner: string, organisationId: string) => (news.holders.includes(owner) ? organisationId : null)
}));
vi.mock('$lib/server/todos/saveTodo', () => ({
	addTodo: async (_: unknown, place: TodoPlace) => {
		const isCarryingCompany = (place.organisationId ?? null) !== null;
		if (isCarryingCompany && !news.isCompanyColumnThere) throw companyNotYetMigrated;
		news.places.push(place);
		return { id: 'raised' };
	}
}));

const raiseTask = vi.fn(async () => null);

function raise(accountId: string, projectId: string | null = null) {
	const reader = { organisationId: fernhill, accountId };
	return raiseNewsStory({} as never, reader, { storyId, title: 'Check the timber quote', projectId }, raiseTask);
}

describe('a Business News story raised as a to-do of one’s own', () => {
	beforeEach(() => {
		news.places = [];
		news.holders = ['odile', 'priya'];
		news.isCompanyColumnThere = true;
		raiseTask.mockClear();
	});

	it('carries the news’s company for one of its people and for a portal contact of its client', async () => {
		await raise('odile');
		await raise('priya');
		expect(news.places).toEqual([
			expect.objectContaining({ ownerAccountId: 'odile', projectId: null, organisationId: fernhill }),
			expect.objectContaining({ ownerAccountId: 'priya', projectId: null, organisationId: fernhill })
		]);
	});

	it('is still raised, with no company, for someone who may not hold it', async () => {
		await raise('wendell');
		expect(news.places).toEqual([expect.objectContaining({ ownerAccountId: 'wendell', organisationId: null })]);
	});

	it('is still raised, with no company, while the company column is not there yet', async () => {
		news.isCompanyColumnThere = false;
		await raise('odile');
		expect(news.places).toEqual([expect.objectContaining({ ownerAccountId: 'odile', organisationId: null })]);
	});

	it('raised on a project goes to the project’s raiser and makes no to-do with a company', async () => {
		await raise('odile', '6f1c2d3e-0000-4000-8000-0000000000c1');
		expect(raiseTask).toHaveBeenCalledOnce();
		expect(news.places).toEqual([]);
	});
});
