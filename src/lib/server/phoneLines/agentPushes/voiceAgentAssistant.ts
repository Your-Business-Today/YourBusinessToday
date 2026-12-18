import { AgentSettings, type AgentSetting } from '$lib/data/phoneLines/agentPush';
import { agentPushRefusals } from '$lib/data/phoneLines/agentPushRefusals';
import { voiceAgentKey } from '../calls/telephonySecrets';

const assistantsAddress = 'https://api.vapi.ai/assistant/';
const answerDeadlineMilliseconds = 10000;

/** Where each setting YBT pushes sits on the agent's assistant: only these fields are ever read or sent. */
const assistantFieldOf: Record<AgentSetting, string> = { [AgentSettings.greeting]: 'firstMessage' };

/** What the agent holds now for a setting, or the sentence saying why it could not be read. */
export type AgentReading = { liveValue: string | null } | { failure: string };

type Assistant = Record<string, unknown>;

async function askTheAgent(assistantId: string, method: string, body?: Assistant): Promise<Response | string> {
	const key = voiceAgentKey();
	if (key === null) return agentPushRefusals.agentKeyNotSet;
	const headers: Record<string, string> = { Authorization: `Bearer ${key}`, Accept: 'application/json', 'User-Agent': 'your-business-today/1.0' };
	if (body !== undefined) headers['Content-Type'] = 'application/json';
	const address = assistantsAddress + encodeURIComponent(assistantId);
	const request = { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(answerDeadlineMilliseconds) };
	const response = await fetch(address, request).catch(() => null);
	if (response === null) return `The voice agent did not answer the ${method}, so nothing more was done.`;
	if (!response.ok) return `The voice agent refused the ${method} with HTTP ${response.status}, so nothing more was done.`;
	return response;
}

/** Reads one setting off the line's assistant as the agent holds it now. */
export async function readAgentSetting(assistantId: string, setting: AgentSetting): Promise<AgentReading> {
	const answer = await askTheAgent(assistantId, 'GET');
	if (typeof answer === 'string') return { failure: answer };
	const assistant = (await answer.json()) as Assistant;
	const liveValue = assistant[assistantFieldOf[setting]];
	return { liveValue: typeof liveValue === 'string' ? liveValue : null };
}

/** Sends one setting to the line's assistant and nothing else, or answers the sentence saying why it was not taken. */
export async function sendAgentSetting(assistantId: string, setting: AgentSetting, value: string): Promise<string | null> {
	const answer = await askTheAgent(assistantId, 'PATCH', { [assistantFieldOf[setting]]: value });
	return typeof answer === 'string' ? answer : null;
}
