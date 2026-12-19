import { voiceAgentKey } from '../calls/telephonySecrets';
import type { AgentCall } from './agentCallRow';

const agentCallsAddress = 'https://api.vapi.ai/call';
const pageSize = 100;
const mostPages = 50;
const pageDeadlineMilliseconds = 30000;

/** What the agent answered: every call since the moment asked for, or why they could not be read. */
export type AgentCallsFetched = { calls: AgentCall[] } | { failure: string };

export const noAgentKey = 'The voice agent key (VAPI_PRIVATE_KEY) is not set, so no call could be fetched';

function pageAddress(since: Date, before: string | null): string {
	const query = new URLSearchParams({ createdAtGe: since.toISOString(), limit: String(pageSize) });
	if (before !== null) query.set('createdAtLe', before);
	return `${agentCallsAddress}?${query.toString()}`;
}

async function fetchPage(key: string, address: string): Promise<AgentCall[] | string> {
	const response = await fetch(address, {
		headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' },
		signal: AbortSignal.timeout(pageDeadlineMilliseconds)
	}).catch((failure: unknown) => String(failure));
	if (typeof response === 'string') return `The voice agent could not be reached: ${response}`;
	if (!response.ok) return `The voice agent refused the call list with HTTP ${response.status}`;
	const page: unknown = await response.json();
	return Array.isArray(page) ? (page as AgentCall[]) : 'The voice agent answered the call list with something other than a list';
}

function oldestCreatedAt(page: AgentCall[]): string | null {
	const times = page.map((call) => call.createdAt).filter((time): time is string => typeof time === 'string');
	return times.sort()[0] ?? null;
}

/** Every call the agent made since the moment given, read newest first a page at a time; each call once. */
export async function fetchAgentCalls(since: Date): Promise<AgentCallsFetched> {
	const key = voiceAgentKey();
	if (key === null) return { failure: noAgentKey };
	const callsById = new Map<string, AgentCall>();
	let before: string | null = null;
	for (let pageNumber = 0; pageNumber < mostPages; pageNumber++) {
		const page = await fetchPage(key, pageAddress(since, before));
		if (typeof page === 'string') return { failure: page };
		const unseen = page.filter((call) => !callsById.has(String(call.id)));
		unseen.forEach((call) => callsById.set(String(call.id), call));
		before = oldestCreatedAt(page);
		if (page.length < pageSize || unseen.length === 0 || before === null) return { calls: [...callsById.values()] };
	}
	return { failure: `The voice agent gave more than ${mostPages * pageSize} calls, so the fetch stopped before the end` };
}
