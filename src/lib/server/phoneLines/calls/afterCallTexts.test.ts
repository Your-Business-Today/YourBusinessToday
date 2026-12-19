import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const log = vi.hoisted(() => ({ answeredBy: vi.fn(async () => null as string | null) }));
const texts = vi.hoisted(() => ({ send: vi.fn(async () => 1) }));

vi.mock('../phoneLineCallLog', () => ({ logCallOutcome: vi.fn(), readCallAnsweredBy: log.answeredBy }));
vi.mock('./voiceAgentHandover', () => ({
	voiceAgentScript: async () => '<Response><Connect/></Response>',
	AgentOpenings: { missedCall: 'missed_call', ownGreeting: 'own_greeting' }
}));
vi.mock('./findPhoneLineByNumber', () => ({ findPhoneLineByNumber: async () => ringingLine }));
vi.mock('./textTheTeam', () => ({ textTheTeam: texts.send }));
vi.mock('$lib/server/receptionistMinutes/minutesLeft', () => ({ findMinutesLeft: async () => 500 }));

const { answerAfterRinging } = await import('./answerAfterRinging');

const service = {} as SupabaseClient;
const call = { callSid: 'CA01', caller: '+447700900999', lineNumber: ringingLine.number };
const lineName = ringingLine.name;

beforeEach(() => {
	vi.clearAllMocks();
	log.answeredBy.mockResolvedValue(null);
});

describe('the text after each call that rang the team', () => {
	it('tells the team who took an answered call', async () => {
		log.answeredBy.mockResolvedValue('Office phone');
		await answerAfterRinging(service, call, { dialStatus: 'completed', answeredSeconds: 125 }, 'https://ybt.example');
		expect(texts.send).toHaveBeenCalledWith(ringingLine, `${lineName}: call from +447700900999. Office phone took it, 2 min.`);
	});

	it('tells the team Ellie took a call they missed, as she takes it', async () => {
		const script = await answerAfterRinging(service, call, { dialStatus: 'no-answer', answeredSeconds: null }, 'https://ybt.example');
		expect(texts.send).toHaveBeenCalledWith(ringingLine, expect.stringContaining('Nobody picked up, so Ellie took it'));
		expect(script).toBe('<Response><Connect/></Response>');
	});

	it('tells the team when the caller rang off while they were rung', async () => {
		await answerAfterRinging(service, call, { dialStatus: 'canceled', answeredSeconds: null }, 'https://ybt.example');
		expect(texts.send).toHaveBeenCalledWith(ringingLine, expect.stringContaining('They rang off before anyone picked up.'));
	});
});
