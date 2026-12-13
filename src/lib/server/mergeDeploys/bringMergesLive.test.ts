import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { bringMergesLive } from './bringMergesLive';
import type { CommitCheck } from './commitCheck';
import type { MergeDeploy } from './mergeDeploy';
import type { Project } from '$lib/server/projects/projectRecord';

const promotionCommit = 'a'.repeat(40);
const fixCommit = 'b'.repeat(40);

const board = vi.hoisted(() => ({
	merges: [] as MergeDeploy[],
	checks: [] as CommitCheck[],
	promotedTaskIds: new Set<string>(),
	live: [] as { taskId: string; liveAt: string; sentence: string }[],
	done: [] as string[],
	workLeft: new Map<string, { note: string }>(),
	keptOpen: [] as { taskId: string; sentence: string }[],
	recordedLive: [] as string[]
}));

vi.mock('./readMergeDeploys', () => ({ readRecentMerges: async () => ({ merges: board.merges, checks: board.checks }) }));
vi.mock('./findPromotedTaskIds', () => ({ findPromotedTaskIds: async () => board.promotedTaskIds }));
vi.mock('./recordTaskLive', () => ({
	recordTaskLive: async (_supabase: unknown, taskId: string) => void board.recordedLive.push(taskId)
}));
vi.mock('./markTaskLive', () => ({
	markTaskLive: async (_supabase: unknown, taskId: string, _project: unknown, liveAt: string, sentence: string) =>
		void board.live.push({ taskId, liveAt, sentence })
}));
vi.mock('$lib/server/projects/updateTaskStatus', () => ({ updateTaskStatus: async (_supabase: unknown, taskId: string) => void board.done.push(taskId) }));
vi.mock('$lib/server/conversations/postMessage', () => ({ postMessage: async () => undefined }));
vi.mock('$lib/server/lifecycle/readWorkLeft', () => ({ readWorkLeft: async (_supabase: unknown, taskId: string) => board.workLeft.get(taskId) ?? null }));
vi.mock('$lib/server/lifecycle/keepTaskOpen', () => ({
	keepTaskOpen: async (_supabase: unknown, notice: { taskId: string; sentence: string }) =>
		void board.keptOpen.push({ taskId: notice.taskId, sentence: notice.sentence })
}));

const updates = { update: () => ({ eq: async () => ({ error: null }) }) };
const supabase = { from: () => updates } as unknown as SupabaseClient;
const portal = { id: 'portal', ownerId: 'owner', defaultBranch: 'main' } as Project;

function merge(taskId: string, commitSha: string): MergeDeploy {
	const pullRequestUrl = 'https://github.com/example/portal/pull/41';
	return { id: `merge-${taskId}`, taskId, projectId: 'portal', commitSha, pullRequestUrl, mergedAt: '2026-11-18T21:54:00Z', liveAt: null };
}

function check(commitSha: string, checkName: string, state: CommitCheck['state']): CommitCheck {
	return { commitSha, checkName, state, runUrl: '' };
}

beforeEach(() =>
	Object.assign(board, {
		merges: [merge('first', promotionCommit), merge('second', promotionCommit)],
		promotedTaskIds: new Set(['first', 'second']),
		...{ checks: [], live: [], done: [], workLeft: new Map(), keptOpen: [], recordedLive: [] }
	})
);

describe('bringing a promotion live once its deploy has finished', () => {
	it('keeps the promoted tasks off live while the site deploy still runs', async () => {
		board.checks = [check(promotionCommit, 'Run test suite', 'passed'), check(promotionCommit, 'Deploy static site', 'running')];
		expect(await bringMergesLive(supabase, portal)).toEqual([]);
		expect(board.live).toEqual([]);
	});

	it('marks every promoted task live at one moment once every deploy check has passed, and leaves their status alone', async () => {
		board.checks = [check(promotionCommit, 'Deploy static site', 'passed'), check(promotionCommit, 'Deploy API', 'passed')];
		await bringMergesLive(supabase, portal);
		expect(board.live.map((entry) => entry.taskId)).toEqual(['first', 'second']);
		expect(new Set(board.live.map((entry) => entry.liveAt)).size).toBe(1);
		expect(board.live[0].sentence).toContain('has finished and its checks passed');
		expect(board.done).toEqual([]);
	});
});

describe('bringing a merge straight into the default branch live', () => {
	it('marks a task merged straight into the default branch done, and records it live for the deploy history', async () => {
		board.merges = [merge('urgent', fixCommit)];
		board.promotedTaskIds = new Set();
		board.checks = [check(fixCommit, 'Deploy static site', 'passed')];
		await bringMergesLive(supabase, portal);
		expect(board.done).toEqual(['urgent']);
		expect(board.recordedLive).toEqual(['urgent']);
		expect(board.live).toEqual([]);
	});

	it('keeps a task open when its lifecycle says parts are still left, and says what shipped and what is left', async () => {
		board.merges = [merge('partial', fixCommit)];
		board.promotedTaskIds = new Set();
		board.checks = [check(fixCommit, 'Deploy static site', 'passed')];
		board.workLeft.set('partial', { note: 'points 4 and 5' });
		await bringMergesLive(supabase, portal);
		expect(board.done).toEqual([]);
		expect(board.recordedLive).toEqual([]);
		expect(board.keptOpen.map((entry) => entry.taskId)).toEqual(['partial']);
		expect(board.keptOpen[0].sentence).toContain('that part is live');
		expect(board.keptOpen[0].sentence).toContain('Still left: points 4 and 5');
	});
});
