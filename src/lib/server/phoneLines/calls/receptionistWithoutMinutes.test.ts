import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const agent = vi.hoisted(() => ({ script: vi.fn(async () => '<Response><Connect/></Response>' as string | null) }));
const minutes = vi.hoisted(() => ({ left: vi.fn(async () => 0) }));

vi.mock('../phoneLineCallLog', () => ({ logCallReached: vi.fn(), logCallOutcome: vi.fn(), readCallAnsweredBy: async () => null }));
vi.mock('./voiceAgentHandover', () => ({
	voiceAgentScript: agent.script,
	AgentOpenings: { missedCall: 'missed_call', ownGreeting: 'own_greeting' }
}));
vi.mock('./findPhoneLineByNumber', () => ({ findPhoneLineByNumber: async () => ringingLine }));
vi.mock('./textTheTeam', () => ({ textTheTeam: async () => 1 }));
vi.mock('$lib/server/receptionistMinutes/minutesLeft', () => ({ findMinutesLeft: minutes.left }));

const { answerIncomingCall } = await import('./answerIncomingCall');
const { answerAfterRinging } = await import('./answerAfterRinging');

const service = {} as SupabaseClient;
const line = ringingLine;
const call = { callSid: 'CA01', caller: '+447700900999', lineNumber: line.number };
const tuesdayMorning = new Date('2026-12-15T09:30:00Z');
const saturday = new Date('2026-12-19T10:00:00Z');
const origin = 'https://ybt.example';

beforeEach(() => {
	vi.clearAllMocks();
	minutes.left.mockResolvedValue(0);
});

describe('a call to a company that holds no receptionist minutes', () => {
	it('still rings the team first in office hours', async () => {
		const script = await answerIncomingCall(service, call, origin, tuesdayMorning);
		expect(script).toContain('<Dial');
		expect(agent.script).not.toHaveBeenCalled();
	});

	it('goes to a plain voicemail, never the agent, when nobody answers', async () => {
		const script = await answerAfterRinging(service, call, { dialStatus: 'no-answer', answeredSeconds: null }, origin);
		expect(script).toContain('<Record maxLength="120" playBeep="true" action="https://ybt.example/api/phone-lines/calls/voicemail-left"');
		expect(agent.script).not.toHaveBeenCalled();
		expect(minutes.left).toHaveBeenCalledWith(service, line.organisationId);
	});

	it('goes to a plain voicemail out of hours', async () => {
		const script = await answerIncomingCall(service, call, origin, saturday);
		expect(script).toContain('Please leave a message after the tone.');
		expect(agent.script).not.toHaveBeenCalled();
	});
});
