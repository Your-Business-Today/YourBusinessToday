import '$lib/server/testing/supabaseEnvironmentMocks';
import './chatConnectorMocks';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { runChatWriting } from './runChatWriting.fixture';
import { moduleNotSwitchedOn } from '../organisationModuleGate';
import { chatMessageRefusals } from '$lib/data/chat/chatMessageRules';
import { chatSummaryRefusals } from '$lib/data/chat/chatSummaryRules';
import { elsewhereRoomId, finance, nigelOnTheConnector, oldRoom, chatModules } from './chatConnectorWorld.fixture';
import type { McpCaller } from '../resolveMcpCaller';

const written = { inserts: [] as Record<string, unknown>[] };

const latestMessageAt = '2026-11-22T09:30:00.123456+00:00';
const latest = { select: () => latest, eq: () => latest, order: () => latest, limit: () => latest, maybeSingle: async () => ({ data: { created_at: latestMessageAt }, error: null }) };
const inserting = (row: Record<string, unknown>) => {
	written.inserts.push(row);
	return { select: () => ({ single: async () => ({ data: { id: 's1', created_at: '2026-11-22T10:00:00Z', ...row }, error: null }) }) };
};
const database = { from: (table: string) => (table === 'chat_messages' ? latest : { insert: inserting }) };
const nigel = { ...nigelOnTheConnector, supabase: database } as unknown as McpCaller;

const record = (input: Record<string, unknown>) => runChatWriting(nigel, 'record_chat_summary', input);

describe("a person's own Claude saving a catch-up of a room, through the connector", () => {
	beforeEach(() => {
		chatModules.switchedOn = ['chat'];
		written.inserts = [];
	});

	it('saves the catch-up as written by the caller through their Claude, and says it marked nothing read', async () => {
		const answer = await record({ roomId: finance.id, words: 'Nigel paid the VAT.', coversUpTo: latestMessageAt });
		expect(answer).toContain(`Catch-up s1 saved for room ${finance.id} of Jewel's chat`);
		expect(answer).toContain('Nothing was marked read and no one was told.');
		expect(written.inserts[0]).toMatchObject({ room_id: finance.id, written_by_account_id: nigel.accountId, written_via: 'claude' });
	});

	it('refuses by the field what does not fit, an archived room and a room of another organisation', async () => {
		expect(await record({ roomId: finance.id, words: '', coversUpTo: latestMessageAt })).toBe(`words: ${chatSummaryRefusals.words}`);
		expect(await record({ roomId: finance.id, words: 'Done.', coversUpTo: '2026-11-22T09:31:00Z' })).toBe(`coversUpTo: ${chatSummaryRefusals.coversPastTheLatest}`);
		expect(await record({ roomId: oldRoom.id, words: 'Done.', coversUpTo: latestMessageAt })).toBe(chatMessageRefusals.archivedRoom);
		expect(await record({ roomId: elsewhereRoomId, words: 'Done.', coversUpTo: latestMessageAt })).toContain('Call list_chat_rooms');
		expect(written.inserts).toEqual([]);
	});

	it('saves nothing while Chat is not switched on for the organisation', async () => {
		chatModules.switchedOn = ['news'];
		expect(await record({ roomId: finance.id, words: 'Done.', coversUpTo: latestMessageAt })).toBe(moduleNotSwitchedOn('chat'));
		expect(written.inserts).toEqual([]);
	});
});
