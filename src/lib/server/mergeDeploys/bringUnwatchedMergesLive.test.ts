import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { bringMergesLive } from './bringMergesLive';
import type { MergeDeploy } from './mergeDeploy';
import type { Project } from '$lib/server/projects/projectRecord';

const firstPromotion = 'a'.repeat(40);
const laterPromotion = 'c'.repeat(40);

const board = vi.hoisted(() => ({ merges: [] as MergeDeploy[], live: [] as { liveAt: string; sentence: string }[] }));

vi.mock('./readMergeDeploys', () => ({ readRecentMerges: async () => ({ merges: board.merges, checks: [] }) }));
vi.mock('./findPromotedTaskIds', () => ({ findPromotedTaskIds: async () => new Set(['tutorials']) }));
vi.mock('./markTaskLive', () => ({
	markTaskLive: async (_supabase: unknown, _taskId: string, _project: unknown, liveAt: string, sentence: string) =>
		void board.live.push({ liveAt, sentence })
}));

const updates = { update: () => ({ eq: async () => ({ error: null }) }) };
const supabase = { from: () => updates } as unknown as SupabaseClient;
const kit = { id: 'kit', ownerId: 'owner', defaultBranch: 'main' } as Project;

function promotion(commitSha: string, mergedAt: string): MergeDeploy {
	const pullRequestUrl = 'https://github.com/example/kit/pull/81';
	return { id: commitSha, taskId: 'tutorials', projectId: 'kit', commitSha, pullRequestUrl, mergedAt, liveAt: null };
}

describe('bringing live a promotion no check ever started on', () => {
	it('marks the task live as of the first promotion that carried it, without saying checks passed', async () => {
		board.merges = [promotion(laterPromotion, '2026-11-26T00:04:44Z'), promotion(firstPromotion, '2026-11-23T00:04:14Z')];
		expect(await bringMergesLive(supabase, kit)).toEqual(['tutorials']);
		expect(board.live.map((entry) => entry.liveAt)).toEqual(['2026-11-23T00:04:14Z', '2026-11-26T00:04:44Z']);
		expect(board.live[0].sentence).toContain('work is live');
		expect(board.live[0].sentence).not.toContain('checks passed');
	});
});
