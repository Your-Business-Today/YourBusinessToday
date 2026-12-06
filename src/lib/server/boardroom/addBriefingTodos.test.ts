import { beforeEach, describe, expect, it, vi } from 'vitest';
import { addBriefingTodos } from './addBriefingTodos';
import { calledMeeting, formerSeat, jeremysSeat, nigelsSeat } from '$lib/data/boardroomMeeting.fixtures';

const board = vi.hoisted(() => ({ written: [] as Record<string, unknown>[][], holders: [] as string[] }));
vi.mock('$lib/server/todos/companyTodoHolder', () => ({
	companyHeldBy: async (owner: string, organisationId: string) => (board.holders.includes(owner) ? organisationId : null)
}));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({
	supabaseServiceClient: () => ({
		from: () => ({
			insert: async (rows: Record<string, unknown>[]) => {
				board.written.push(rows);
				return { error: null };
			}
		})
	})
}));

const occasion = { meeting: calledMeeting, organisationName: 'Fernhill Joinery', calledByName: 'Nigel', calledBy: 'nigel' };

describe('the to-dos that brief each director for a meeting', () => {
	beforeEach(() => {
		board.written = [];
		board.holders = [];
	});

	it('carry the meeting’s company on the list of every director who may hold it', async () => {
		board.holders = ['nigel', 'jeremy'];
		const briefed = await addBriefingTodos(occasion, [nigelsSeat, jeremysSeat]);
		expect(briefed).toBe(2);
		expect(board.written).toEqual([
			[
				expect.objectContaining({ owner_account_id: 'nigel', organisation_id: calledMeeting.organisationId }),
				expect.objectContaining({ owner_account_id: 'jeremy', organisation_id: calledMeeting.organisationId })
			]
		]);
	});

	it('are still raised, with no company, for a director who may not hold it', async () => {
		board.holders = ['nigel'];
		await addBriefingTodos(occasion, [nigelsSeat, formerSeat]);
		const [rows] = board.written;
		expect(rows).toHaveLength(2);
		expect(rows[0]).toHaveProperty('organisation_id', calledMeeting.organisationId);
		expect(rows[1]).not.toHaveProperty('organisation_id');
		expect(rows.every((row) => row.project_id === undefined)).toBe(true);
	});
});
