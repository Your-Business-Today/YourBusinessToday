import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { bringWaitingMergesLive } from './bringWaitingMergesLive';

const board = vi.hoisted(() => ({ waitingRows: [] as { project_id: string }[], looked: [] as string[] }));

vi.mock('$lib/server/agentSkills/readProjectsById', () => ({
	readProjectsById: async (_supabase: unknown, projectIds: string[]) => projectIds.map((id) => ({ id }))
}));
vi.mock('./bringMergesLive', () => ({
	bringMergesLive: async (_supabase: unknown, project: { id: string }) => {
		board.looked.push(project.id);
		return [`${project.id}-task`];
	}
}));

const waiting = { is: () => waiting, gte: async () => ({ data: board.waitingRows, error: null }) };
const supabase = { from: () => ({ select: () => waiting }) } as unknown as SupabaseClient;

describe('looking again at merges still waiting to go live', () => {
	it('looks once at each project with a merge waiting, and gives the tasks brought live', async () => {
		board.waitingRows = [{ project_id: 'kit' }, { project_id: 'kit' }, { project_id: 'portal' }];
		expect(await bringWaitingMergesLive(supabase)).toEqual(['kit-task', 'portal-task']);
		expect(board.looked).toEqual(['kit', 'portal']);
	});
});
