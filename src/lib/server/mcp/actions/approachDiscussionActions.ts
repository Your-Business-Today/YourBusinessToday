import { discussionLimits } from '$lib/data/approachDiscussion/discussionRules';
import { messagePosted, postApproachMessage } from '$lib/server/approachDiscussion/postApproachMessage';
import { objectSchema, readText, textField } from '../actionTypes';
import { postedViaChannels } from '$lib/data/conversationTurn';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** The discussion on an approach email through the connector, where a Claude answers people and other Claudes. */
export const approachDiscussionActions: McpAction[] = [
	{
		name: 'post_approach_message',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'say something in the discussion on the approach email waiting to go to a picked firm: a question, a proposal for a ' +
			'line, or an answer to what a person or another Claude said there; it changes no wording and sends nothing',
		guidance:
			'Only so many approach emails go each day, so each is worked on until it is right, and the discussion is where ' +
			'that happens. read_pipeline for the firm gives the email and its discussion, the oldest message first, and says ' +
			'when a person had the last word. Answer what was said, plainly and briefly: propose a change and the reason, or ask ' +
			'what you need to know. When the change is agreed or plainly asked for, make it with redraft_prospect_approach, ' +
			'whose whatChanged is kept here with the wording it replaced, rather than posting the new wording as a message.',
		inputSchema: objectSchema(
			{
				companyNumber: textField('The firm’s company number, as read_pipeline gives it'),
				message: textField(`What to say, at most ${discussionLimits.longestBody} characters`)
			},
			['companyNumber', 'message']
		),
		run: async (caller, input) => post(caller, input)
	}
];

async function post(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const speaker = { accountId: caller.accountId, postedVia: postedViaChannels.claude };
	const refusal = await postApproachMessage(caller.supabase, readText(input, 'companyNumber'), readText(input, 'message'), speaker);
	return refusal ?? messagePosted;
}
