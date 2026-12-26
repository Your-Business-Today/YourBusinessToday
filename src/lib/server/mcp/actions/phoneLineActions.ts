import { phoneLineFields, phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
import { objectSchema, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import { phoneLineAgentPushActions } from './phoneLineAgentPushActions';
import { phoneLineClosureActions } from './phoneLineClosureActions';
import { phoneLineReceptionistActions } from './phoneLineReceptionistActions';
import { phoneLineRingingActions } from './phoneLineRingingActions';
import { phoneLineGuidance, readLines, removePerson, saveLine, savePerson, setMailbox } from './phoneLineRuns';
import { phoneLineSchemas } from './phoneLineSchemas';

export const phoneLineActions: McpAction[] = [
	{
		name: 'read_phone_lines',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'every client phone line YBT runs, with its company, mailbox, greeting and who callers may be put through to',
		guidance: phoneLineGuidance,
		inputSchema: objectSchema({}),
		run: readLines
	},
	{
		name: 'save_phone_line',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: 'set up a client phone line, or change one, by its line code: number, name, company, mailbox and greeting',
		guidance: phoneLineGuidance,
		inputSchema: phoneLineSchemas.line,
		run: saveLine
	},
	{
		name: 'save_phone_line_put_through',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: 'add someone callers may be put through to on a phone line, with when to use them, or change one by its putThroughId',
		guidance: phoneLineGuidance,
		inputSchema: phoneLineSchemas.putThrough,
		run: savePerson
	},
	{
		name: 'remove_phone_line_put_through',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: 'take someone off a phone line, so callers are no longer put through to them',
		guidance: phoneLineGuidance,
		inputSchema: objectSchema(
			{ [phoneLineFields.putThroughId]: textField('The putThroughId read_phone_lines gives') },
			[phoneLineFields.putThroughId]
		),
		run: removePerson
	},
	{
		name: 'set_phone_line_team_mailbox',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: "give a team its own mailbox on a phone line for the messages taken for it, or take it off with no mailbox",
		guidance: phoneLineGuidance,
		inputSchema: objectSchema(
			{
				[phoneLineFields.lineCode]: textField('The line code, such as 1012'),
				[phoneLineFields.team]: textField(`The team, a lower-case word such as accounts, at most ${phoneLineLimits.longestTeam} characters`),
				[phoneLineFields.mailbox]: textField("Its mailbox; left out, the team's messages go to the line's own mailbox")
			},
			[phoneLineFields.lineCode, phoneLineFields.team]
		),
		run: setMailbox
	},
	...phoneLineRingingActions,
	...phoneLineClosureActions,
	...phoneLineAgentPushActions,
	...phoneLineReceptionistActions
];
