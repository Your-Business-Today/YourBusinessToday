import { describeRanked } from '$lib/server/approachRanking/rankFirmApproach';
import { discussionLimits } from '$lib/data/approachDiscussion/discussionRules';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { rankWithReason } from '$lib/server/approachDiscussion/rankWithReason';
import { lowestPlace } from '$lib/data/approachRanking/rankRules';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** The ranking of the emails at Ready to send through the connector, through the same door as the page. */
export const approachRankingActions: McpAction[] = [
	{
		name: 'rank_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'move the email ready for a picked firm to a place among the emails at Ready to send, 1 the first to go; the others ' +
			'close up around it, linked firms move as the one email they share, and it sends nothing',
		guidance:
			'Only so many approach emails can go each day, so the order decides who is written to first. read_pipeline for the Ready to send stage ' +
			'lists the firms in ranked order, each with its place, its kind of business, cash, staff and fit; ' +
			'read_pipeline for a firm gives its key financials and summary. Rank on the person’s word, or propose an order ' +
			'with the reason for each move and make it on their yes. Give the reason with the move and it is kept in the ' +
			'email’s discussion, where the next person or Claude reads why it stands where it does.',
		inputSchema: objectSchema(
			{
				companyNumber: textField('The firm’s company number, as read_pipeline gives it'),
				place: { type: 'integer', minimum: lowestPlace, description: 'The place to move its email to, counted from 1; at most the number of emails at Ready to send' },
				reason: textField(`Why it belongs at that place, kept in the email’s discussion, at most ${discussionLimits.longestBody} characters`)
			},
			['companyNumber', 'place']
		),
		run: async (caller, input) => rank(caller, input)
	}
];

async function rank(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const asked = { companyNumber: readText(input, 'companyNumber'), place: input.place, reason: readText(input, 'reason') };
	const ranked = await rankWithReason(caller.supabase, asked, { accountId: caller.accountId, postedVia: postedViaChannels.claude });
	return typeof ranked === 'string' ? ranked : describeRanked(ranked);
}
