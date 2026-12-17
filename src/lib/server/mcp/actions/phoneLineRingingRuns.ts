import { callOutcomeWords, callWayWords, ringingWords } from '$lib/data/phoneLines/callWords';
import type { PhoneLineCall } from '$lib/data/phoneLines/phoneLineCall';
import { formatUkDateTime } from '$lib/data/britishDate';
import { readLatestCalls } from '$lib/server/phoneLines/readLatestCalls';
import { savePhoneLineRinging } from '$lib/server/phoneLines/savePhoneLineRinging';
import type { McpCaller } from '../resolveMcpCaller';
import { givenFrom } from './phoneLineRuns';

function describeCall(call: PhoneLineCall): string {
	const answeredBy = call.answeredBy === null ? '' : `, by ${call.answeredBy}`;
	return `- ${formatUkDateTime(call.startedAt)}, line ${call.lineCode}, ${call.caller}: ${callWayWords(call.way)}, ${callOutcomeWords(call.outcome)}${answeredBy}`;
}

export async function saveRinging(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const saved = await savePhoneLineRinging(caller.supabase, givenFrom(input));
	if (typeof saved === 'string') return `${saved} Nothing was changed.`;
	return `Line ${saved.lineCode}: ${ringingWords(saved)}`;
}

export async function readCalls(caller: McpCaller): Promise<string> {
	const calls = await readLatestCalls(caller.supabase);
	if (calls.length === 0) return 'No call has reached a line through YBT yet: calls are logged once a line number sends its calls to YBT.';
	return ['Latest calls, newest first:', ...calls.map(describeCall)].join('\n');
}
