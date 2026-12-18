import { agentPushFields, type AgentPush } from '$lib/data/phoneLines/agentPush';
import { agentPushChangeWords, agentPushOutcomeWords } from '$lib/data/phoneLines/agentPushWords';
import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
import { formatUkDateTime } from '$lib/data/britishDate';
import { approveAgentPush } from '$lib/server/phoneLines/agentPushes/approveAgentPush';
import { askAgentPush } from '$lib/server/phoneLines/agentPushes/askAgentPush';
import { declineAgentPush } from '$lib/server/phoneLines/agentPushes/declineAgentPush';
import { readAgentGreeting } from '$lib/server/phoneLines/agentPushes/readAgentGreeting';
import { readAgentPushes } from '$lib/server/phoneLines/agentPushes/readAgentPushes';
import type { AgentPushSettled } from '$lib/server/phoneLines/agentPushes/waitingAgentPush';
import { readText } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const nothingChanged = 'Nothing was changed.';

function givenFrom(input: Record<string, unknown>): Record<string, string> {
	const fields = [phoneLineFields.lineCode, agentPushFields.pushId];
	return Object.fromEntries(fields.map((field) => [field, readText(input, field)]));
}

function describePush(push: AgentPush): string {
	const note = push.note === null ? '' : ` ${push.note}`;
	const asked = formatUkDateTime(push.askedAt);
	return `- Line ${push.lineCode}, asked ${asked} (pushId ${push.id}): ${agentPushOutcomeWords(push.outcome)}. ${agentPushChangeWords(push)}.${note}`;
}

function describeSettled(settled: AgentPushSettled): string {
	const note = settled.note === null ? '' : ` ${settled.note}`;
	return `Line ${settled.lineCode}: ${agentPushOutcomeWords(settled.outcome)}.${note}`;
}

export async function readPushes(caller: McpCaller): Promise<string> {
	const pushes = await readAgentPushes(caller.supabase);
	if (pushes.length === 0) return 'Nothing has been asked to be pushed to the voice agent yet. ask_phone_line_agent_push asks for one.';
	return ['Pushes to the voice agent, those waiting for approval first:', ...pushes.map(describePush)].join('\n');
}

export async function askPush(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const asked = await askAgentPush(caller.supabase, givenFrom(input), caller.accountId);
	if (typeof asked === 'string') return `${asked} ${nothingChanged}`;
	return `Line ${asked.lineCode}: pushing the greeting "${asked.newValue}" to Ellie waits for an administrator's approval.`;
}

export async function approvePush(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const settled = await approveAgentPush(caller.supabase, givenFrom(input), caller.accountId);
	if (typeof settled === 'string') return `${settled} ${nothingChanged}`;
	return describeSettled(settled);
}

export async function declinePush(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const settled = await declineAgentPush(caller.supabase, givenFrom(input), caller.accountId);
	if (typeof settled === 'string') return `${settled} ${nothingChanged}`;
	return describeSettled(settled);
}

export async function readGreeting(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const read = await readAgentGreeting(caller.supabase, givenFrom(input));
	if (typeof read === 'string') return `${read} ${nothingChanged}`;
	const sameness = read.isSameAsLine ? "the same as the line's greeting" : "different from the line's greeting, so ask_phone_line_agent_push can replace it";
	return `Line ${read.lineCode}: Ellie says "${read.liveGreeting ?? ''}", ${sameness}. YBT now knows this as her greeting.`;
}
