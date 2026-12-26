import { callHoursWords } from '$lib/data/phoneLines/callHours';
import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
import { readPhoneLines } from '$lib/server/phoneLines/readPhoneLines';
import { removePutThroughPerson } from '$lib/server/phoneLines/removePutThroughPerson';
import { savePhoneLine } from '$lib/server/phoneLines/savePhoneLine';
import { savePutThroughPerson } from '$lib/server/phoneLines/savePutThroughPerson';
import { setTeamMailbox } from '$lib/server/phoneLines/setTeamMailbox';
import { readText } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { describePhoneLine } from './describePhoneLines';

const nothingChanged = 'Nothing was changed.';

export const phoneLineGuidance =
	'YBT runs phone lines for its clients as a service. Each line is held here with its company, the mailbox its calls go to, ' +
	'how it is answered and who the voice agent may put a caller through to; /admin/phone-lines shows the same. ' +
	'A line rings the team first only once its number sends its calls to YBT; until then the voice agent answers as it is set up where it runs. ' +
	'A line is named by its line code; the company is an organisationId from list_organisations.';

export function givenFrom(input: Record<string, unknown>): Record<string, string> {
	return Object.fromEntries(Object.values(phoneLineFields).map((field) => [field, readText(input, field)]));
}

export async function readLines(caller: McpCaller): Promise<string> {
	const lines = await readPhoneLines(caller.supabase);
	if (lines.length === 0) return 'No phone line is held yet. save_phone_line sets one up.';
	return lines.map(describePhoneLine).join('\n\n');
}

export async function saveLine(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const saved = await savePhoneLine(caller.supabase, givenFrom(input), caller.accountId);
	if (typeof saved === 'string') return `${saved} ${nothingChanged}`;
	return `Line ${saved.lineCode} (${saved.name}, ${saved.number}) is set up, its calls going to ${saved.mailbox}.`;
}

export async function savePerson(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const saved = await savePutThroughPerson(caller.supabase, givenFrom(input));
	if (typeof saved === 'string') return `${saved} ${nothingChanged}`;
	const hours = saved.callHours === null ? '' : ` The receptionist may ring them ${callHoursWords(saved.callHours)}.`;
	return `On line ${saved.lineCode}, callers may be put through to ${saved.name} on ${saved.number}: ${saved.whenToUse}${hours}`;
}

export async function removePerson(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const removed = await removePutThroughPerson(caller.supabase, givenFrom(input));
	if (typeof removed === 'string') return `${removed} ${nothingChanged}`;
	return `${removed.name} is taken off the line: callers are no longer put through to them.`;
}

export async function setMailbox(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const set = await setTeamMailbox(caller.supabase, givenFrom(input));
	if (typeof set === 'string') return `${set} ${nothingChanged}`;
	if (set.mailbox === null) return `On line ${set.lineCode}, messages for ${set.team} go to the line's own mailbox.`;
	return `On line ${set.lineCode}, messages for ${set.team} go to ${set.mailbox}, the line's mailbox copied in.`;
}
