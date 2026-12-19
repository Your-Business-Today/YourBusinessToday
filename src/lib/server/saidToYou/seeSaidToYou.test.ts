import { describe, expect, it, vi } from 'vitest';
import { seeSaidOn } from './seeSaidToYou';

const reachedTaskId = '7cd5b303-c66f-4753-84c7-e40d5616f278';
const otherTaskId = '00000000-0000-4000-8000-000000000001';

function callerReaching(taskIds: string[]) {
	const written: Record<string, unknown>[] = [];
	const chain = (rows: unknown[]) => {
		const query = { select: () => query, in: () => query, eq: () => query, delete: () => query, update: () => query, then: (done: (value: unknown) => void) => done({ data: rows, error: null }) };
		return query;
	};
	const from = vi.fn(() => ({ ...chain(taskIds.map((id) => ({ id }))), insert: async (row: Record<string, unknown>) => (written.push(row), { error: null }) }));
	const caller = { accountId: 'nigel', ownedProjectIds: ['ybt'], memberProjectIds: [], isStaff: false, supabase: { from } };
	return { caller: caller as never, written };
}

describe('marking what was said seen', () => {
	it('keeps when the person saw a goal or task on a project they reach', async () => {
		const { caller, written } = callerReaching([reachedTaskId]);
		expect(await seeSaidOn(caller, [{ subjectKind: 'task', subjectId: reachedTaskId }])).toBeNull();
		expect(written).toMatchObject([{ account_id: 'nigel', task_id: reachedTaskId }]);
	});

	it('refuses nothing named, an id that is not one, and a task on no project they reach', async () => {
		const { caller, written } = callerReaching([reachedTaskId]);
		expect(await seeSaidOn(caller, [])).toContain('Nothing was marked seen');
		expect(await seeSaidOn(caller, [{ subjectKind: 'task', subjectId: 'pre-onboarding' }])).toContain('must be an id');
		expect(await seeSaidOn(caller, [{ subjectKind: 'task', subjectId: otherTaskId }])).toContain('Nothing was marked seen');
		expect(written).toEqual([]);
	});
});
