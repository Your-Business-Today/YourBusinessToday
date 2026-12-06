import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { reopenReleasedTask } from './reopenReleasedTask';
import { lifecycleOutcomes, lifecycleSteps, type LifecycleStepName } from '$lib/data/lifecycleStep';
import type { LifecycleStepInput } from '$lib/data/validateLifecycleStep';

const board = vi.hoisted(() => ({ status: 'done', keptOpen: [] as { taskId: string; sentence: string }[] }));

vi.mock('./keepTaskOpenForWorkLeft', () => ({
	keepTaskOpenForWorkLeft: async (_supabase: unknown, notice: { taskId: string; sentence: string }) =>
		void board.keptOpen.push({ taskId: notice.taskId, sentence: notice.sentence })
}));

const taskRow = { maybeSingle: async () => ({ data: { status: board.status }, error: null }) };
const supabase = { from: () => ({ select: () => ({ eq: () => taskRow }) }) } as unknown as SupabaseClient;

function step(name: LifecycleStepName, note: string): LifecycleStepInput {
	const blanks = { model: '', runUrl: '', branchName: '' };
	return { step: name, outcome: lifecycleOutcomes.none, agent: 'Claude cloud session', note, ...blanks };
}

describe('releasing work on a task the merge already closed', () => {
	beforeEach(() => Object.assign(board, { status: 'done', keptOpen: [] }));

	it('puts the task back In progress and says what is left', async () => {
		const answer = await reopenReleasedTask(supabase, { taskId: 'a312' }, step(lifecycleSteps.released, 'points 4 and 5'), 'james');
		expect(board.keptOpen).toEqual([{ taskId: 'a312', sentence: expect.stringContaining('Still left: points 4 and 5') }]);
		expect(answer).toContain('back In progress');
	});

	it('leaves an open task as it is', async () => {
		board.status = 'in_progress';
		expect(await reopenReleasedTask(supabase, { taskId: 'a312' }, step(lifecycleSteps.released, 'point 5'), 'james')).toBe('');
		expect(board.keptOpen).toEqual([]);
	});

	it('reopens nothing for a step that is not a release', async () => {
		expect(await reopenReleasedTask(supabase, { taskId: 'a312' }, step(lifecycleSteps.built, ''), 'james')).toBe('');
		expect(board.keptOpen).toEqual([]);
	});
});
