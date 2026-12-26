import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';

const held = vi.hoisted(() => ({ secrets: null as object | null, receptionist: vi.fn(), minutesLeft: vi.fn() }));
vi.mock('../calls/telephonySecrets', () => ({ receptionistSecrets: () => held.secrets, voiceAgentKey: () => null }));
vi.mock('./receptionistRecord', () => ({ findReceptionistOnLine: held.receptionist }));
vi.mock('$lib/server/receptionistMinutes/minutesLeft', () => ({ findMinutesLeft: held.minutesLeft }));

const { receptionistScript } = await import('../calls/receptionistScript');
const service = {} as SupabaseClient;
const { ringing } = ringingLine;
const line = { ...ringingLine, ringing: { ...ringing, voiceAgentNumberId: null, voiceAgentAssistantId: null } };
const connectScript = '<?xml version="1.0"?><Response><Connect/></Response>';
const network = vi.fn();

const answerFor = (opening: 'own_greeting' | 'missed_call') => receptionistScript(service, line, '+447700900999', opening, 'https://ybt.example');

beforeEach(() => {
	vi.clearAllMocks();
	vi.stubGlobal('fetch', network);
	held.secrets = { apiKey: 'made-up-key', webhookSecret: 'made-up-secret' };
	held.receptionist.mockResolvedValue({ agentId: 'agent_01', isAnswering: true });
	held.minutesLeft.mockResolvedValue(10);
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
