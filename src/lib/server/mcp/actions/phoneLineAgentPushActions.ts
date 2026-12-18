import { agentPushFields } from '$lib/data/phoneLines/agentPush';
import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
import { objectSchema, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import { approvePush, askPush, declinePush, readGreeting, readPushes } from './phoneLineAgentPushRuns';
import { phoneLineGuidance } from './phoneLineRuns';

const pushGuidance =
	`${phoneLineGuidance} A line's greeting reaches its voice agent (Ellie, on Vapi) only by a push: ask_phone_line_agent_push ` +
	'asks for it, and an administrator approves it with approve_phone_line_agent_push. Approving reads what Ellie holds now ' +
	'and sends only the greeting, and only when she still holds what YBT last knew; a greeting changed in the Vapi dashboard ' +
	'meanwhile is refused, never overwritten. record_phone_line_agent_greeting reads her live greeting into YBT after such a ' +
	'refusal. No secret is sent and nothing is created or deleted in Vapi.';

const lineOnly = objectSchema({ [phoneLineFields.lineCode]: textField('The line code, such as 1013') }, [phoneLineFields.lineCode]);
const pushOnly = objectSchema({ [agentPushFields.pushId]: textField('The pushId read_phone_line_agent_pushes gives') }, [agentPushFields.pushId]);

export const phoneLineAgentPushActions: McpAction[] = [
	{
		name: 'read_phone_line_agent_pushes',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: "the pushes of phone lines' greetings to their voice agent, those waiting for approval first, with how each went",
		guidance: pushGuidance,
		inputSchema: objectSchema({}),
		run: readPushes
	},
	{
		name: 'ask_phone_line_agent_push',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: "ask for a phone line's greeting to be pushed to its voice agent; nothing is sent until an administrator approves it",
		guidance: pushGuidance,
		inputSchema: lineOnly,
		run: askPush
	},
	{
		name: 'approve_phone_line_agent_push',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: "approve a waiting push: send the line's greeting to its voice agent, unless the agent was changed outside YBT meanwhile",
		guidance: pushGuidance,
		inputSchema: pushOnly,
		run: approvePush
	},
	{
		name: 'decline_phone_line_agent_push',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: 'decline a waiting push, so nothing is sent to the voice agent',
		guidance: pushGuidance,
		inputSchema: pushOnly,
		run: declinePush
	},
	{
		name: 'record_phone_line_agent_greeting',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: "read the greeting a line's voice agent holds now and record it as what YBT knows, leaving the line's own greeting as it is",
		guidance: pushGuidance,
		inputSchema: lineOnly,
		run: readGreeting
	}
];
