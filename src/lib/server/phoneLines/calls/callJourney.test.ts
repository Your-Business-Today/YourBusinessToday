import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const log = vi.hoisted(() => ({ reached: vi.fn(), outcome: vi.fn(), answeredBy: vi.fn(async () => null as string | null) }));
const agent = vi.hoisted(() => ({ script: vi.fn(async () => '<Response><Connect/></Response>' as string | null) }));
const madeUpLine = vi.hoisted(() => ({ current: null as unknown }));
const minutes = vi.hoisted(() => ({ left: vi.fn(async () => 500) }));

vi.mock('../phoneLineCallLog', () => ({
	logCallReached: log.reached,
	logCallOutcome: log.outcome,
	readCallAnsweredBy: log.answeredBy
}));
vi.mock('./voiceAgentHandover', () => ({
	voiceAgentScript: agent.script,
	AgentOpenings: { missedCall: 'missed_call', ownGreeting: 'own_greeting' }
}));
vi.mock('./findPhoneLineByNumber', () => ({ findPhoneLineByNumber: async () => madeUpLine.current }));
vi.mock('$lib/server/receptionistMinutes/minutesLeft', () => ({ findMinutesLeft: minutes.left }));

const { answerIncomingCall } = await import('./answerIncomingCall');
const { answerAfterRinging } = await import('./answerAfterRinging');

const service = {} as SupabaseClient;
const call = { callSid: 'CA01', caller: '+447700900999', lineNumber: '+447700900141' };
const tuesdayMorning = new Date('2026-12-15T09:30:00Z');
const saturday = new Date('2026-12-19T10:00:00Z');
const origin = 'https://ybt.example';

const line = ringingLine;

beforeEach(() => {
	vi.clearAllMocks();
	madeUpLine.current = line;
	log.answeredBy.mockResolvedValue(null);
	minutes.left.mockResolvedValue(500);
});

describe('a call to a line that rings the team first', () => {
	it('rings the team in office hours and logs the way it went', async () => {
		const script = await answerIncomingCall(service, call, 'https://ybt.example', tuesdayMorning);
		expect(script).toContain('<Number url="https://ybt.example/api/phone-lines/calls/screening?line=2041"');
		expect(log.reached).toHaveBeenCalledWith(service, 'line', call, 'rang_the_team');
		expect(agent.script).not.toHaveBeenCalled();
	});

	it('goes straight to the agent with its own greeting out of hours', async () => {
		await answerIncomingCall(service, call, 'https://ybt.example', saturday);
		expect(log.reached).toHaveBeenCalledWith(service, 'line', call, 'out_of_hours');
		expect(agent.script).toHaveBeenCalledWith(line, call.caller, 'own_greeting');
	});

	it('is logged as answered and ends when a team member pressed to take it', async () => {
		log.answeredBy.mockResolvedValue('Office phone');
		const script = await answerAfterRinging(service, call, { dialStatus: 'completed', answeredSeconds: 84 }, origin);
		expect(log.outcome).toHaveBeenCalledWith(service, 'CA01', 'answered', 84);
		expect(script).toContain('<Hangup/>');
	});

	it('is handed to the agent with the missed-call greeting when nobody answers', async () => {
		const script = await answerAfterRinging(service, call, { dialStatus: 'no-answer', answeredSeconds: null }, origin);
		expect(log.outcome).toHaveBeenCalledWith(service, 'CA01', 'missed', null);
		expect(agent.script).toHaveBeenCalledWith(line, call.caller, 'missed_call');
		expect(script).toBe('<Response><Connect/></Response>');
	});

	it('counts a voicemail that picked up but never pressed to answer as missed', async () => {
		await answerAfterRinging(service, call, { dialStatus: 'completed', answeredSeconds: 30 }, origin);
		expect(log.outcome).toHaveBeenCalledWith(service, 'CA01', 'missed', null);
		expect(agent.script).toHaveBeenCalled();
	});

	it('is logged as the caller ringing off when they hang up while the team is rung', async () => {
		await answerAfterRinging(service, call, { dialStatus: 'canceled', answeredSeconds: null }, origin);
		expect(log.outcome).toHaveBeenCalledWith(service, 'CA01', 'caller_hung_up', null);
		expect(agent.script).not.toHaveBeenCalled();
	});

	it('apologises rather than falling silent when the agent cannot be reached', async () => {
		agent.script.mockResolvedValueOnce(null);
		const script = await answerAfterRinging(service, call, { dialStatus: 'busy', answeredSeconds: null }, origin);
		expect(script).toContain('Sorry, nobody can take your call just now.');
	});
});

describe('a call to a company that holds no receptionist minutes', () => {
	it('still rings the team first in office hours', async () => {
		minutes.left.mockResolvedValue(0);
		const script = await answerIncomingCall(service, call, origin, tuesdayMorning);
		expect(script).toContain('<Dial');
		expect(agent.script).not.toHaveBeenCalled();
	});

	it('goes to a plain voicemail, never the agent, when nobody answers', async () => {
		minutes.left.mockResolvedValue(0);
		const script = await answerAfterRinging(service, call, { dialStatus: 'no-answer', answeredSeconds: null }, origin);
		expect(script).toContain('<Record maxLength="120" playBeep="true" action="https://ybt.example/api/phone-lines/calls/voicemail-left"');
		expect(agent.script).not.toHaveBeenCalled();
		expect(minutes.left).toHaveBeenCalledWith(service, line.organisationId);
	});

	it('goes to a plain voicemail out of hours', async () => {
		minutes.left.mockResolvedValue(0);
		const script = await answerIncomingCall(service, call, origin, saturday);
		expect(script).toContain('Please leave a message after the tone.');
		expect(agent.script).not.toHaveBeenCalled();
	});
});
