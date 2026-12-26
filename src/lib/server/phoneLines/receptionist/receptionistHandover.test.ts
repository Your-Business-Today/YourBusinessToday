import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { dutyMobile, ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const held = vi.hoisted(() => ({ secrets: null as object | null, receptionist: vi.fn(), minutesLeft: vi.fn(), people: vi.fn() }));
vi.mock('../calls/telephonySecrets', () => ({ receptionistSecrets: () => held.secrets, voiceAgentKey: () => null }));
vi.mock('./receptionistRecord', () => ({ findReceptionistOnLine: held.receptionist }));
vi.mock('./passOns/readPeopleTakingCalls', () => ({ readPeopleTakingCalls: held.people }));
vi.mock('$lib/server/receptionistMinutes/minutesLeft', () => ({ findMinutesLeft: held.minutesLeft }));

const { receptionistScript } = await import('../calls/receptionistScript');
const service = {} as SupabaseClient;
const { ringing } = ringingLine;
const line = { ...ringingLine, ringing: { ...ringing, voiceAgentNumberId: null, voiceAgentAssistantId: null } };
const connectScript = '<?xml version="1.0"?><Response><Connect/></Response>';
const network = vi.fn();

const callToTake = { callSid: 'CA01', caller: '+447700900999', opening: 'own_greeting', personNotReached: null } as const;
const answerFor = (opening: 'own_greeting' | 'missed_call') => receptionistScript(service, line, { ...callToTake, opening }, 'https://ybt.example');

function conversationSent() {
	const { calls } = network.mock;
	const [, request] = calls[0];
	return JSON.parse(request.body).conversation_initiation_client_data;
}

beforeEach(() => {
	vi.clearAllMocks();
	vi.stubGlobal('fetch', network);
	held.secrets = { apiKey: 'made-up-key', webhookSecret: 'made-up-secret' };
	held.receptionist.mockResolvedValue({ agentId: 'agent_01', isAnswering: true });
	held.minutesLeft.mockResolvedValue(10);
	held.people.mockResolvedValue([dutyMobile]);
	network.mockImplementation(async () => new Response(connectScript));
});

describe("a call to a line its company's receptionist answers", () => {
	it.each([
		['own_greeting', line.greeting],
		['missed_call', ringing.missedCallGreeting]
	] as const)('is handed over opening with the %s', async (opening, greeting) => {
		expect(await answerFor(opening)).toBe(connectScript);
		const { calls } = network.mock;
		const [address, request] = calls[0];
		expect(address).toBe('https://api.elevenlabs.io/v1/convai/twilio/register-call');
		expect(JSON.parse(request.body)).toMatchObject({
			agent_id: 'agent_01',
			from_number: '+447700900999',
			to_number: line.number,
			conversation_initiation_client_data: {
				conversation_config_override: { agent: { first_message: greeting } },
				dynamic_variables: { company_name: line.companyName, people: line.putThroughPeople.map(({ name }) => name).join(', ') || 'nobody by name', caller_number: '+447700900999' }
			}
		});
	});

	it('carries the phone call and who takes calls now, with when to put a caller through to them', async () => {
		await answerFor('own_greeting');
		const { dynamic_variables: variables } = conversationSent();
		expect(variables).toMatchObject({ phone_call_id: 'CA01', people_taking_calls: 'Duty mobile (Urgent)' });
	});

	it('says who could not be reached when a call comes back, and has nobody more to pass it to', async () => {
		await receptionistScript(service, line, { ...callToTake, opening: 'not_reached', personNotReached: 'Duty mobile' }, 'https://ybt.example');
		const { conversation_config_override: override, dynamic_variables: variables } = conversationSent();
		const { agent } = override;
		expect(agent.first_message).toBe("I'm sorry, Duty mobile could not take your call. Would you like to leave a message?");
		expect(variables.people_taking_calls).toBe('nobody at the moment');
	});

	it('takes the script whether it comes as it is or as a JSON text', async () => {
		network.mockImplementation(async () => new Response(JSON.stringify(connectScript)));
		expect(await answerFor('own_greeting')).toBe(connectScript);
	});

	it.each([
		['the secrets are not set', () => void (held.secrets = null)],
		['no receptionist is set up', () => held.receptionist.mockResolvedValue(null)],
		['the receptionist is stopped', () => held.receptionist.mockResolvedValue({ agentId: 'agent_01', isAnswering: false })],
		['the company holds no minutes', () => held.minutesLeft.mockResolvedValue(0)]
	])('goes to voicemail with nothing sent to ElevenLabs when %s', async (_, arrange) => {
		arrange();
		expect(await answerFor('own_greeting')).toContain('<Record');
		expect(network).not.toHaveBeenCalled();
	});

	it('goes to voicemail when ElevenLabs refuses or does not answer', async () => {
		network.mockResolvedValueOnce(new Response('', { status: 500 }));
		expect(await answerFor('own_greeting')).toContain('<Record');
		network.mockRejectedValueOnce(new Error('timed out'));
		expect(await answerFor('own_greeting')).toContain('<Record');
	});
});
