import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const known = 'Hello, Harbour Lane, Ellie speaking.';
const wanted = 'Hello, you are through to Harbour Lane. Calls are recorded.';
const pushId = '58585858-5858-4858-8858-000000000041';

const held = vi.hoisted(() => ({ settled: vi.fn(), knownRecorded: vi.fn(), live: { firstMessage: '' } as Record<string, unknown> }));

vi.mock('$env/dynamic/private', () => ({ env: { VAPI_PRIVATE_KEY: 'made-up-key' } }));
vi.mock('./agentLine', () => ({
	findAgentLine: async () => ({ id: 'line', lineCode: '2041', greeting: wanted, greetingKnownOnAgent: known, assistantId: 'assistant-2041' }),
	recordGreetingKnownOnAgent: held.knownRecorded
}));
vi.mock('./waitingAgentPush', () => ({
	findAgentPush: async () => ({ id: pushId, lineCode: '2041', setting: 'first_message', knownValue: known, newValue: wanted, isDecided: false }),
	settleAgentPush: async (_supabase: unknown, push: { lineCode: string }, settled: object) => {
		held.settled(settled);
		return { lineCode: push.lineCode, ...settled };
	}
}));

const sent: { method: string; body: unknown }[] = [];
vi.stubGlobal('fetch', async (_address: string, request: { method: string; body?: string }) => {
	sent.push({ method: request.method, body: request.body === undefined ? undefined : JSON.parse(request.body) });
	return new Response(JSON.stringify({ ...held.live, isServerUrlSecretSet: true, model: { messages: [] } }), { status: 200 });
});

const { approveAgentPush } = await import('./approveAgentPush');
const supabase = {} as SupabaseClient;

beforeEach(() => {
	vi.clearAllMocks();
	sent.length = 0;
});

describe('approving a push of a line greeting to Ellie', () => {
	it('sends the greeting alone when Ellie still holds what YBT knew', async () => {
		held.live = { firstMessage: known };
		const settled = await approveAgentPush(supabase, { pushId }, 'administrator');
		expect(settled).toMatchObject({ outcome: 'pushed' });
		expect(sent.map((request) => request.method)).toEqual(['GET', 'PATCH']);
		expect(sent[1].body).toEqual({ firstMessage: wanted });
		expect(held.knownRecorded).toHaveBeenCalledWith(supabase, 'line', wanted);
	});

	it('refuses, sending nothing, when Ellie was edited in the Vapi dashboard meanwhile', async () => {
		held.live = { firstMessage: 'Hi, Ellie here.' };
		const settled = await approveAgentPush(supabase, { pushId }, 'administrator');
		expect(settled).toMatchObject({ outcome: 'refused_drift' });
		expect(sent.map((request) => request.method)).toEqual(['GET']);
		expect(held.knownRecorded).not.toHaveBeenCalled();
	});

	it('sends nothing when Ellie already holds the new greeting', async () => {
		held.live = { firstMessage: wanted };
		const settled = await approveAgentPush(supabase, { pushId }, 'administrator');
		expect(settled).toMatchObject({ outcome: 'already_live' });
		expect(sent.map((request) => request.method)).toEqual(['GET']);
	});

	it('refuses a push named by something that is not an id', async () => {
		const settled = await approveAgentPush(supabase, { pushId: 'not-a-push' }, 'administrator');
		expect(typeof settled).toBe('string');
		expect(sent).toEqual([]);
	});
});
