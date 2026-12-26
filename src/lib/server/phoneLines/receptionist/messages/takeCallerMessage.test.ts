import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { keptMessage } from '$lib/data/phoneLines/receptionist/callerMessage.fixture';

const world = vi.hoisted(() => ({ receptionist: vi.fn(), messages: vi.fn(), keep: vi.fn(), land: vi.fn() }));
vi.mock('../receptionistRecord', () => ({ findReceptionistOnLine: world.receptionist }));
vi.mock('./callerMessageRecord', () => ({ readMessagesOfCall: world.messages, keepCallerMessage: world.keep }));
vi.mock('./landCallerMessage', () => ({ landOrRecordFailure: world.land }));

const { takeCallerMessage } = await import('./takeCallerMessage');
const service = {} as SupabaseClient;
const others = ['one', 'two', 'three'].map((message) => ({ ...keptMessage, message }));

beforeEach(() => {
	vi.clearAllMocks();
	world.receptionist.mockResolvedValue({ isAnswering: true });
	world.messages.mockResolvedValue([]);
});

describe('taking a message on a call', () => {
	it('keeps it before landing it', async () => {
		world.messages.mockResolvedValueOnce([]).mockResolvedValueOnce([keptMessage]);
		expect(await takeCallerMessage(service, 'line', keptMessage)).toMatchObject({ taken: true });
		expect(world.keep).toHaveBeenCalledWith(service, 'line', keptMessage);
		expect(world.land).toHaveBeenCalledWith(service, { isAnswering: true }, keptMessage);
	});

	it('stops at three a call, though the same words again are still taken', async () => {
		world.messages.mockResolvedValue(others);
		expect(await takeCallerMessage(service, 'line', keptMessage)).toMatchObject({ taken: false });
		expect(world.keep).not.toHaveBeenCalled();
		expect(await takeCallerMessage(service, 'line', others[0])).toMatchObject({ taken: true });
	});

	it.each([['none is set up', null], ['it is stopped', { isAnswering: false }]])('takes nothing when %s', async (_, receptionist) => {
		world.receptionist.mockResolvedValue(receptionist);
		expect(await takeCallerMessage(service, 'line', keptMessage)).toMatchObject({ taken: false });
		expect(world.keep).not.toHaveBeenCalled();
	});
});
