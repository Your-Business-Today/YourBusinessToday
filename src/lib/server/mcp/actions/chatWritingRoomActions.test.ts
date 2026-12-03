import '$lib/server/testing/supabaseEnvironmentMocks';
import './chatConnectorMocks';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { runChatWriting } from './runChatWriting.fixture';
import type { McpCaller } from '../resolveMcpCaller';
import { chatRoomFieldRefusals, chatRoomLimits } from '$lib/data/chat/chatRoomRules';
import { chatRoomPlacementRefusals } from '$lib/data/chat/chatRoomPlacement';
import { chatWritingRefusals } from '$lib/data/chat/chatWritingRules';
import { chatDatabase, elsewhereRoomId, finance, forgetWhatWasWritten, general, jewel, nigelOnTheConnector, oldRoom, chatModules } from './chatConnectorWorld.fixture';

const nigel = nigelOnTheConnector as unknown as McpCaller;

const run = (name: string, input: Record<string, unknown>) => runChatWriting(nigel, name, input);

describe("a person's own Claude keeping the organisation's chat rooms, through the connector", () => {
	beforeEach(() => {
		forgetWhatWasWritten();
		chatModules.switchedOn = ['chat'];
	});

	it('opens a room as the site’s New does, refusing a name past its limit by the field', async () => {
		expect(await run('create_chat_room', { name: 'Estimating', purpose: 'Prices for tenders', parentRoomId: finance.id })).toContain('Estimating is open');
		expect(chatDatabase.inserts[0].row).toMatchObject({ organisation_id: jewel.id, created_by: nigel.accountId, name: 'Estimating', parent_room_id: finance.id });
		expect(await run('create_chat_room', { name: 'a'.repeat(chatRoomLimits.longestName + 1) })).toBe(`name: ${chatRoomFieldRefusals.name}`);
		expect(await run('create_chat_room', { name: 'Tenders', purpose: 7 })).toBe(`purpose: ${chatRoomFieldRefusals.purpose}`);
	});

	it('refuses to open a room under a room of another organisation', async () => {
		expect(await run('create_chat_room', { name: 'Estimating', parentRoomId: elsewhereRoomId })).toBe(chatRoomPlacementRefusals.parentNotListed);
		expect(chatDatabase.inserts).toEqual([]);
	});

	it('changes only the fields given, keeping the rest as the room has them', async () => {
		expect(await run('update_chat_room', { roomId: finance.id, purpose: 'The bank.' })).toContain('Finance is saved');
		expect(chatDatabase.updates[0].row).toEqual({ name: 'Finance', purpose: 'The bank.', parent_room_id: null });
	});

	it('archives through the site’s Archive, never General, and never brings a room back', async () => {
		expect(await run('update_chat_room', { roomId: finance.id, isArchived: true })).toContain('Finance is archived');
		expect(chatDatabase.updates[0].row).toHaveProperty('archived_at');
		expect(await run('update_chat_room', { roomId: general.id, isArchived: true })).toBe(chatRoomPlacementRefusals.generalIsNeverArchived);
		expect(await run('update_chat_room', { roomId: oldRoom.id, isArchived: false })).toBe(chatWritingRefusals.isArchived);
		expect(chatDatabase.updates).toHaveLength(1);
	});

	it('refuses a room of another organisation, and an archived one, changing nothing', async () => {
		expect(await run('update_chat_room', { roomId: elsewhereRoomId, name: 'Elsewhere' })).toContain('Call list_chat_rooms');
		expect(await run('update_chat_room', { roomId: elsewhereRoomId, isArchived: true })).toContain('Call list_chat_rooms');
		expect(await run('update_chat_room', { roomId: oldRoom.id, name: 'Older' })).toContain(chatRoomPlacementRefusals.roomNotListed);
		expect(chatDatabase.updates).toEqual([]);
	});

});
