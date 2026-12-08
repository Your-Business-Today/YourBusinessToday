import { describeFit } from '$lib/data/prospectSummary/prospectSummary';
import { fitMeaning, fitRange, summaryLimits, trendOrder } from '$lib/data/prospectSummary/summaryRules';
import { keepSummary } from '$lib/server/prospectSummary/keepSummary';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const trendField = (figure: string) => ({ type: 'string', enum: trendOrder, description: `Where its ${figure} is heading across the accounts it has filed, not_known when they do not say` });

/** The summary kept on a picked firm in the same points as every other, which Ready to send is ranked on. */
export const prospectSummaryActions: McpAction[] = [
	{
		name: 'save_prospect_summary',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'keep the summary of a picked firm in the same points as every other firm: the kind of business, who decides, what we ' +
			'would automate first, where its cash and staff are heading, and its fit from 1 to 5 with the reason; saving again replaces it',
		guidance:
			'Written from the firm’s five findings, read with read_pipeline for the firm, and refused until all five are kept. ' +
			'Save it as soon as all five are kept, whether or not the firm has an email: Researching lists the best fit first, ' +
			'and marks a firm of fit 4 or 5 with no email for a person to find one by hand. ' +
			'It is what people rank the firms at Ready to send on, so say each point the same way for every firm, in a few plain ' +
			`words, and never a figure that is not on the record. Fit: ${fitMeaning}. read_pipeline for the firm gives its key ` +
			'financials beside the summary.',
		inputSchema: objectSchema(
			{
				companyNumber: textField('The firm’s company number, as read_pipeline gives it'),
				kindOfBusiness: textField(`What it is in a few words, such as "Forecourt electrical contractor", at most ${summaryLimits.longestKindOfBusiness} characters`),
				decisionMaker: textField(`Who decides and their role, such as "Mark Billett, founder and director", at most ${summaryLimits.longestDecisionMaker} characters`),
				automateFirst: textField(`The one piece of its work we would automate first, at most ${summaryLimits.longestAutomateFirst} characters`),
				cashTrend: trendField('cash at bank'),
				staffTrend: trendField('staff count'),
				fit: { type: 'integer', minimum: fitRange.weakest, maximum: fitRange.strongest, description: `How well it fits what we sell: ${fitMeaning}` },
				fitReason: textField(`Why that fit, in a sentence, at most ${summaryLimits.longestFitReason} characters`)
			},
			['companyNumber', 'kindOfBusiness', 'decisionMaker', 'automateFirst', 'cashTrend', 'staffTrend', 'fit', 'fitReason']
		),
		run: async (caller, input) => saveSummary(caller, input)
	}
];

async function saveSummary(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const texts = { companyNumber: readText(input, 'companyNumber'), kindOfBusiness: readText(input, 'kindOfBusiness'), decisionMaker: readText(input, 'decisionMaker'), automateFirst: readText(input, 'automateFirst') };
	const judged = { cashTrend: readText(input, 'cashTrend'), staffTrend: readText(input, 'staffTrend'), fit: input.fit, fitReason: readText(input, 'fitReason') };
	const kept = await keepSummary(caller.supabase, { ...texts, ...judged }, caller.accountId);
	if (typeof kept === 'string') return kept;
	return `Kept the summary of ${kept.companyNumber}: ${kept.kindOfBusiness}, ${describeFit(kept.fit)}. It shows on its card on the Pipeline.`;
}
