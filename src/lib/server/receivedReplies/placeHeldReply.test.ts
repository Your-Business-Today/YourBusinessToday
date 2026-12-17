import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const record = vi.hoisted(() => ({ markReplyPlaced: vi.fn() }));
vi.mock('./receivedReplyRecord', () => record);

const { placeHeldReply } = await import('./placeHeldReply');

const replyId = '6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f';

function databaseAnswering(answers: Record<string, unknown>): SupabaseClient {
	const queryOn = (table: string) => {
		const query: Record<string, unknown> = {};
		for (const step of ['select', 'eq', 'not', 'or', 'order', 'limit']) query[step] = () => query;
		query.maybeSingle = async () => ({ data: answers[table] ?? null, error: null });
		return query;
	};
	return { from: queryOn } as unknown as SupabaseClient;
}

describe('putting a held reply on its firm', () => {
	beforeEach(() => vi.clearAllMocks());

	it('puts it on the approach sent to the firm, so the firm moves to Replied', async () => {
		const database = databaseAnswering({ received_approach_replies: { id: replyId }, prospect_approaches: { id: 'approach-1', company_number: '01234567' } });
		const outcome = await placeHeldReply(database, replyId, '01234567');
		expect(outcome.isPlaced).toBe(true);
		expect(record.markReplyPlaced).toHaveBeenCalledWith(database, replyId, { approachId: 'approach-1', companyNumber: '01234567' });
	});

	it('refuses a reply that is not held', async () => {
		const outcome = await placeHeldReply(databaseAnswering({}), replyId, '01234567');
		expect(outcome).toEqual({ isPlaced: false, message: expect.stringContaining('No held reply has that id') });
	});

	it('refuses a firm no approach of ours was sent to', async () => {
		const outcome = await placeHeldReply(databaseAnswering({ received_approach_replies: { id: replyId } }), replyId, '01234567');
		expect(outcome.message).toContain('No approach email of ours was sent to that firm');
		expect(record.markReplyPlaced).not.toHaveBeenCalled();
	});

	it('refuses before reading anything when the input does not fit', async () => {
		const outcome = await placeHeldReply(databaseAnswering({}), 'r-1', '01234567');
		expect(outcome.message).toContain('replyId');
	});
});
