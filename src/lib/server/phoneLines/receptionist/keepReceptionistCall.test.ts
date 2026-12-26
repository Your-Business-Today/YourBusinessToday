import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { archivedCallLimits } from '$lib/data/phoneLines/archivedCall';
import { keptMessage } from '$lib/data/phoneLines/receptionist/callerMessage.fixture';

const world = vi.hoisted(() => ({ messages: vi.fn(), land: vi.fn(), failed: vi.fn(), passOn: vi.fn() }));
vi.mock('./messages/callerMessageRecord', () => ({ readMessagesOfCall: world.messages }));
vi.mock('./passOns/passOnRecord', () => ({ findAgentCallPassOn: world.passOn }));
vi.mock('./messages/landCallerMessage', () => ({ landOrRecordFailure: world.land }));
vi.mock('$lib/server/projectErrors/ownErrorLog', () => ({ recordOwnError: world.failed }));

const { keepReceptionistCall } = await import('./keepReceptionistCall');

const upsert = vi.fn(async (_rows: object[], _options: object) => ({ error: null }));
const service = { from: () => ({ upsert }) } as unknown as SupabaseClient;
const receptionist = { lineId: 'line', organisationId: 'company', chatbotId: 'chatbot', agentId: 'agent', isAnswering: true };
const report = {
	agentId: 'agent',
	callId: 'conv_01',
	callSeconds: 90,
	startedAt: '2026-12-26T09:00:00.000Z',
	caller: null,
	endedReason: 'customer-ended-call',
	summary: 'Left a message.',
	transcript: 'User: Hello.'
};

beforeEach(() => {
	vi.clearAllMocks();
	world.messages.mockResolvedValue([keptMessage]);
	world.passOn.mockResolvedValue(null);
});

describe("a receptionist's finished call", () => {
	it('is kept once with its transcript and details, and its messages landed', async () => {
		await keepReceptionistCall(service, receptionist, report);
		const { calls } = upsert.mock;
		const [[rows, options]] = calls;
		expect(options).toEqual({ onConflict: 'agent_call_id' });
		expect(rows).toEqual([
			expect.objectContaining({
				phone_line_id: 'line', agent_call_id: 'conv_01', ended_at: '2026-12-26T09:01:30.000Z', transcript: 'User: Hello.',
				details: expect.objectContaining({ call_type: 'message taken' })
			})
		]);
		expect(world.land).toHaveBeenCalledWith(service, receptionist, keptMessage);
	});

	it.each([
		['answered', 'assistant-forwarded-call', { call_type: 'put through', asked_for: 'Dan Hughes' }],
		['missed', 'assistant-forwarded-call', { call_type: 'put through', asked_for: 'Dan Hughes' }],
		['not_rung', 'customer-ended-call', { call_type: 'message taken' }]
	])('that was passed on and ended %s is kept as ended by %s', async (outcome, endedReason, details) => {
		world.passOn.mockResolvedValue({ personName: 'Dan Hughes', outcome, answeredSeconds: null });
		await keepReceptionistCall(service, receptionist, report);
		const { calls } = upsert.mock;
		const [[rows]] = calls;
		expect(rows).toEqual([expect.objectContaining({ ended_reason: endedReason, details: expect.objectContaining(details) })]);
	});

	it.each([
		['longer than its column', { transcript: 't'.repeat(archivedCallLimits.longestTranscript + 1) }],
		['without its start', { startedAt: null }]
	])('is refused and counted, never cut, when it comes %s, and its messages still land', async (_, change) => {
		await keepReceptionistCall(service, receptionist, { ...report, ...change });
		expect(upsert).not.toHaveBeenCalled();
		expect(world.failed).toHaveBeenCalledOnce();
		expect(world.land).toHaveBeenCalledOnce();
	});
});
