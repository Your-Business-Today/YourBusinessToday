import { closureWords } from '$lib/data/phoneLines/callWords';
import { phoneLineFields, phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
import { removePhoneLineClosure } from '$lib/server/phoneLines/removePhoneLineClosure';
import { savePhoneLineClosure } from '$lib/server/phoneLines/savePhoneLineClosure';
import { objectSchema, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { givenFrom, phoneLineGuidance } from './phoneLineRuns';

const closureGuidance =
	`${phoneLineGuidance} A line closed for some days, such as a Christmas shutdown, rings nobody on them: the voice ` +
	'agent answers every call straight away, as out of hours. read_phone_lines lists each closure with its closureId.';

async function closeLine(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const saved = await savePhoneLineClosure(caller.supabase, givenFrom(input));
	if (typeof saved === 'string') return `${saved} Nothing was changed.`;
	return `Line ${saved.lineCode} is closed ${closureWords(saved)}: Ellie answers every call on those days.`;
}

async function openLine(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const removed = await removePhoneLineClosure(caller.supabase, givenFrom(input));
	if (typeof removed === 'string') return `${removed} Nothing was changed.`;
	return `The closure for ${removed.reason} is taken off: the line rings the team on those days as usual.`;
}

export const phoneLineClosureActions: McpAction[] = [
	{
		name: 'add_phone_line_closure',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: 'close a phone line for some days, such as a Christmas shutdown, so the voice agent answers every call on them',
		guidance: closureGuidance,
		inputSchema: objectSchema(
			{
				[phoneLineFields.lineCode]: textField('The line code, such as 1013'),
				[phoneLineFields.firstDay]: textField('The first day closed, such as 2026-12-24'),
				[phoneLineFields.lastDay]: textField('The last day closed, the same as the first for a single day'),
				[phoneLineFields.reason]: textField(`Why it is closed, such as Christmas shutdown, at most ${phoneLineLimits.longestClosureReason} characters`)
			},
			[phoneLineFields.lineCode, phoneLineFields.firstDay, phoneLineFields.lastDay, phoneLineFields.reason]
		),
		run: closeLine
	},
	{
		name: 'remove_phone_line_closure',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: 'take a closure off a phone line, so it rings the team on those days as usual',
		guidance: closureGuidance,
		inputSchema: objectSchema({ [phoneLineFields.closureId]: textField('The closureId read_phone_lines gives') }, [phoneLineFields.closureId]),
		run: openLine
	}
];
