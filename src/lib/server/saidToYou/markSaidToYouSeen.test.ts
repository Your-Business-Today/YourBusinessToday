import { describe, expect, it } from 'vitest';
import { markSaidToYouSeen } from './markSaidToYouSeen';

const taskId = '7cd5b303-c66f-4753-84c7-e40d5616f278';
const goalId = '20ac5ac8-68de-44e5-86f8-62516dc44538';

type Update = { table: string; values: Record<string, unknown>; filters: Record<string, unknown> };

function databaseHolding(reachedIds: string[]) {
	const updates: Update[] = [];
	const from = (table: string) => {
		const filters: Record<string, unknown> = {};
		let values: Record<string, unknown> | null = null;
		const settle = () => {
			if (values !== null) updates.push({ table, values, filters });
			return { data: reachedIds.map((id) => ({ id })), error: null };
		};
		const query = {
			select: () => query,
			in: () => query,
			delete: () => query,
			update: (changes: Record<string, unknown>) => ((values = changes), query),
			eq: (column: string, value: unknown) => ((filters[column] = value), query),
			insert: async () => ({ error: null }),
			then: (done: (value: unknown) => void) => done(settle())
		};
		return query;
	};
	return { supabase: { from } as never, updates };
}

describe('marking what was said to you seen', () => {
	it('marks read the notifications on each goal and task it marks seen, so the bell goes down with the list', async () => {
		const { supabase, updates } = databaseHolding([taskId, goalId]);
		const subjects = [
			{ subjectKind: 'task' as const, subjectId: taskId },
			{ subjectKind: 'goal' as const, subjectId: goalId }
		];
		expect(await markSaidToYouSeen(supabase, { accountId: 'james', subjects, projectIds: ['ybt'] })).toBeNull();
		const readMarks = updates.filter((update) => update.table === 'notifications');
		expect(readMarks).toEqual([
			{ table: 'notifications', values: { is_read: true }, filters: { recipient_id: 'james', task_id: taskId, is_read: false } },
			{ table: 'notifications', values: { is_read: true }, filters: { recipient_id: 'james', goal_id: goalId, is_read: false } }
		]);
	});
});
