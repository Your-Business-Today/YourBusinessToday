import { objectSchema, readText, textField } from '../actionTypes';
import { discussionLimits } from '$lib/data/approachDiscussion/discussionRules';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { rewriteApproachClose } from '$lib/server/approaches/rewriteApproachClose';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** The close of an approach rewritten alone, for a change to how every email ends, keeping it lined up. */
export const approachCloseActions: McpAction[] = [
	{
		name: 'rewrite_prospect_approach_close',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'replace only the closing paragraph of one approach email not yet sent, the one before the sign-off, keeping every ' +
			'other word; a lined up email stays lined up; it sends nothing',
		guidance:
			'For a change to how emails end, made across the emails waiting to go. read_pipeline gives each email’s words: write ' +
			'its new close for that firm as draft_prospect_approach’s guidance says, one paragraph, and give it alone. The rest ' +
			'of the email, any line after the sign-off included, ' +
			'is kept as it was, so an email a person lined up stays lined up. The whole email must still pass the ' +
			'style check. Any other change is a rewrite with redraft_prospect_approach, which stands a lined up email down. Say ' +
			'in whatChanged what you changed and why; it is kept in the email’s discussion with the wording it replaced.',
		inputSchema: objectSchema(
			{
				approachId: textField('The email’s approach id, as read_pipeline gives it'),
				close: textField('The new closing paragraph, the one before the sign-off, as one paragraph'),
				whatChanged: textField(`What this rewrite changed and why, for the email’s discussion, at most ${discussionLimits.longestBody} characters`)
			},
			['approachId', 'close', 'whatChanged']
		),
		run: async (caller, input) => rewriteClose(caller, input)
	}
];

async function rewriteClose(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const speaker = { accountId: caller.accountId, postedVia: postedViaChannels.claude };
	const rewrite = { approachId: readText(input, 'approachId'), close: readText(input, 'close'), whatChanged: readText(input, 'whatChanged') };
	const answer = await rewriteApproachClose(caller.supabase, rewrite, speaker);
	return answer.said;
}
