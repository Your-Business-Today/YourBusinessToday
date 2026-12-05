import { fitMeaning } from './summaryRules';

/** A firm as the summary prompt names it. */
export type FirmToSummarise = { companyNumber: string; name: string };

/**
 * What Copy prompt to summarise puts on the clipboard: each firm named is read through the connector and summed up in
 * the same points, so the firms at Ready to send can be ranked side by side. Nothing is written to any firm.
 */
export function summaryPromptOf(firms: FirmToSummarise[]): string {
	return [
		`Using the Your Business Today connector, sum up ${describeHowMany(firms.length)} on the sales Pipeline so we can rank who to write to.`,
		'',
		'For each firm:',
		'1. read_pipeline with its companyNumber for its key financials and its five findings.',
		'2. Keep its summary with save_prospect_summary: the kind of business in a few words, who decides and their role, the one piece of its work we would automate first, where its cash and its staff are heading across the accounts it has filed, and its fit from 1 to 5 with the reason.',
		`3. Fit: ${fitMeaning}.`,
		'4. Say each point the same way for every firm, in plain words, and never a figure that is not on the record.',
		'',
		'Then show me a table, the strongest fit first: the firm, the kind of business, who decides, cash, staff and fit. When I say which should go first, move each with rank_prospect_approach. Do not write or send any email.',
		'',
		'The firms:',
		...firms.map((firm) => `- ${firm.name} (${firm.companyNumber})`)
	].join('\n');
}

function describeHowMany(count: number): string {
	return count === 1 ? 'this firm' : `these ${count} firms`;
}
