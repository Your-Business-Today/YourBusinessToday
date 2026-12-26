import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import { lostToTheAgentReason } from '$lib/data/phoneLines/callFetchWindow';
import { archiveAgentCalls } from './archiveAgentCalls';
import { fetchAgentCalls, noAgentKey } from './fetchAgentCalls';

vi.mock('./fetchAgentCalls', () => ({ fetchAgentCalls: vi.fn(), noAgentKey: 'no key' }));

const now = new Date('2026-12-18T05:47:00Z');
const lineId = 'line-1012';

type Written = { upserted: unknown[]; inserted: unknown[]; deletedBefore: Record<string, string> };

function fakeService(written: Written): SupabaseClient {
	const lines = { data: [{ id: lineId, voice_agent_number_id: 'number-1012' }], error: null };
	const table = (name: string) => ({
		select: () => ({ not: async () => lines }),
		upsert: async (rows: unknown[]) => (written.upserted.push(...rows), { error: null }),
		insert: async (row: unknown) => (written.inserted.push(row), { error: null }),
		delete: () => ({ lt: async (_column: string, before: string) => ((written.deletedBefore[name] = before), { error: null }) })
	});
	return { from: table } as unknown as SupabaseClient;
}

const heldCall = { id: 'call-1', phoneNumberId: 'number-1012', createdAt: '2026-12-17T09:00:00.000Z' };
const otherNumberCall = { id: 'call-2', phoneNumberId: 'someone-else', createdAt: '2026-12-17T10:00:00.000Z' };

describe('archiveAgentCalls', () => {
	it('moves nothing when the voice agent cannot be read, so the next fetch measures any gap from the last that worked', async () => {
		vi.mocked(fetchAgentCalls).mockResolvedValueOnce({ failure: noAgentKey });
		const written: Written = { upserted: [], inserted: [], deletedBefore: {} };
		const archiving = await archiveAgentCalls(fakeService(written), now, '2026-11-01T00:00:00.000Z');
		expect(archiving).toEqual({ keptCount: 0, fetchedAt: null, note: noAgentKey });
		expect(written).toEqual({ upserted: [], inserted: [], deletedBefore: {} });
	});

	it('keeps the calls on held lines, names the calls let go as a gap, and deletes what is past a year', async () => {
		vi.mocked(fetchAgentCalls).mockResolvedValueOnce({ calls: [heldCall, otherNumberCall] });
		const written: Written = { upserted: [], inserted: [], deletedBefore: {} };
		const archiving = await archiveAgentCalls(fakeService(written), now, '2026-11-01T00:00:00.000Z');
		expect(written.upserted).toMatchObject([{ agent_call_id: 'call-1', phone_line_id: lineId }]);
		expect(written.inserted).toMatchObject([{ gap_from: '2026-11-01T00:00:00.000Z', reason: lostToTheAgentReason }]);
		expect(written.deletedBefore).toEqual({ phone_line_agent_calls: '2025-12-18T05:47:00.000Z', phone_line_messages: '2025-12-18T05:47:00.000Z', phone_line_pass_ons: '2025-12-18T05:47:00.000Z', phone_line_call_gaps: '2025-12-18T05:47:00.000Z' });
		expect(archiving).toEqual({ keptCount: 1, fetchedAt: now.toISOString(), note: '1 calls kept; 1 on numbers no line holds were left out' });
	});
});
