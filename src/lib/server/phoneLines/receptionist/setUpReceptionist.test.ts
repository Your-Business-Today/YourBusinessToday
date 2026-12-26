import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ringingLine } from '$lib/data/phoneLines/ringingLine.fixture';
import { receptionistRefusals } from '$lib/data/phoneLines/receptionist/receptionistRefusals';

const world = vi.hoisted(() => ({ line: vi.fn(), chatbots: vi.fn(), held: vi.fn(), projects: vi.fn(), secrets: null as object | null }));
vi.mock('../calls/findPhoneLineByCode', () => ({ findPhoneLineByCode: world.line }));
vi.mock('$lib/server/projects/getProjectsOfOrganisation', () => ({ getProjectsOfOrganisation: world.projects }));
vi.mock('./receptionistChatbots', () => ({ readChatbotsOfCompany: world.chatbots }));
vi.mock('./receptionistRecord', () => ({ findReceptionistOnLine: world.held, receptionistsTable: 'phone_line_receptionists' }));
vi.mock('../calls/telephonySecrets', () => ({ receptionistSecrets: () => world.secrets }));

const { setUpReceptionist } = await import('./setUpReceptionist');

const chatbotId = '58585858-5858-4858-8858-000000000051';
const requestsProjectId = '58585858-5858-4858-8858-000000000061';
const given = { lineCode: '2041', chatbotId, requestsProjectId };
const line = { ...ringingLine, ringing: { ...ringingLine.ringing, voiceAgentNumberId: null, voiceAgentAssistantId: null } };
const network = vi.fn();
const upsert = vi.fn(async (_row: Record<string, unknown>, _options: object) => ({ error: null }));
const supabase = { from: () => ({ upsert }) } as unknown as SupabaseClient;
const agentAsked = () => {
	const { calls } = network.mock;
	return calls[0];
};
const receptionistsHeld = () => {
	const { calls } = upsert.mock;
	return calls.map(([row]) => row);
};
const setUp = () => setUpReceptionist(supabase, given, { setUpBy: 'administrator', origin: 'https://ybt.example' });

beforeEach(() => {
	vi.clearAllMocks();
	vi.stubGlobal('fetch', network);
	world.secrets = { apiKey: 'made-up-key', webhookSecret: 'made-up-secret' };
	world.line.mockResolvedValue(line);
	world.chatbots.mockResolvedValue([{ chatbotId, name: 'Front desk' }]);
	world.projects.mockResolvedValue([{ id: requestsProjectId }]);
	world.held.mockResolvedValue(null);
	network.mockImplementation(async () => new Response('{"agent_id":"agent_new"}'));
});

describe('setting a receptionist up on a line', () => {
	it('makes its agent, then holds it answering from the chatbot chosen', async () => {
		expect(await setUp()).toEqual({ lineCode: '2041', chatbotName: 'Front desk' });
		expect(agentAsked()).toMatchObject(['https://api.elevenlabs.io/v1/convai/agents/create', { method: 'POST' }]);
		expect(receptionistsHeld()).toMatchObject([
			{ agent_id: 'agent_new', chatbot_id: chatbotId, organisation_id: 'company', requests_project_id: requestsProjectId, is_answering: true }
		]);
	});

	it('updates the agent the line has, and makes another only when ElevenLabs no longer holds it', async () => {
		world.held.mockResolvedValue({ agentId: 'agent_held' });
		await setUp();
		expect(agentAsked()).toMatchObject(['https://api.elevenlabs.io/v1/convai/agents/agent_held', { method: 'PATCH' }]);
		network.mockResolvedValueOnce(new Response('', { status: 404 }));
		await setUp();
		expect(receptionistsHeld()).toMatchObject([{ agent_id: 'agent_held' }, { agent_id: 'agent_new' }]);
	});

	it.each<[string, () => void, string]>([
		['Ellie answers the line', () => world.line.mockResolvedValue(ringingLine), receptionistRefusals.lineAnsweredOnVapi],
		["the chatbot is not the company's", () => world.chatbots.mockResolvedValue([]), receptionistRefusals.chatbotNotTheCompanys],
		["the requests project is not the company's", () => world.projects.mockResolvedValue([]), receptionistRefusals.projectNotTheCompanys],
		['the secrets are not set', () => void (world.secrets = null), receptionistRefusals.notSwitchedOn]
	])('is refused with nothing sent or held when %s', async (_, arrange, refusal) => {
		arrange();
		expect(await setUp()).toBe(refusal);
		expect(network).not.toHaveBeenCalled();
		expect(upsert).not.toHaveBeenCalled();
	});
});
