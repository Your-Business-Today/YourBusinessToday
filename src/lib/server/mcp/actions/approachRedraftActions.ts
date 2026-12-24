import { approachTextProperties, approachTextRequired, paragraphFindingsNotAList, emailFieldsSent } from './approachTextInput';
import { objectSchema, readText, textField } from '../actionTypes';
import { readApproachRedraft } from '$lib/server/approaches/validateApproachRedraft';
import { describeCoverage } from '$lib/data/prospectLinks/describeCoverage';
import { discussionLimits } from '$lib/data/approachDiscussion/discussionRules';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { redraftWithAccount } from '$lib/server/approachDiscussion/redraftWithAccount';
import { isLabelled } from '$lib/data/approaches/approachTestLabel';
import { readTestLabelSent, testLabelProperties } from './approachTestLabelInput';
import { writeTestLabel } from '$lib/server/approaches/approachTestLabelWriter';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** The email written again from its firm's research, for a prompt copied from the Pipeline or the research run. */
export const approachRedraftActions: McpAction[] = [
	{
		name: 'redraft_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'replace the subject and body of one approach email not yet sent, shaped by its firm’s five research findings without reciting them; ' +
			'refused until all five are kept; it sends nothing',
		guidance:
			'read_prospect_research for the firm first, and keep any finding still missing with save_prospect_finding. Then write the ' +
			'new email from the findings as draft_prospect_approach’s guidance says, taking in what the person added, and name ' +
			'the finding behind each paragraph. An email written before the research, or before its firm was linked with another, ' +
			'is rewritten this way: read_pipeline for the firm names its linked companies, and the one email is regarding them ' +
			'all, each named, written from the research of each. It then waits at Ready to send. The rewrite is kept in the ' +
			'email’s discussion with the wording it replaced: say in whatChanged what you changed and why, in a sentence or two, ' +
			'answering what was last said there. A rewrite may offer a day or a meeting when the person asks for one; a first ' +
			'draft never does.',
		inputSchema: objectSchema(
			{
				approachId: textField('The email’s approach id, as read_pipeline for the firm or the prompt copied from its card gives it'),
				...approachTextProperties,
				...testLabelProperties,
				whatChanged: textField(`What this rewrite changed and why, for the email’s discussion, at most ${discussionLimits.longestBody} characters`)
			},
			['approachId', ...approachTextRequired]
		),
		run: async (caller, input) => redraft(caller, input)
	}
];

async function redraft(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const fields = emailFieldsSent(input);
	if (fields === null) return paragraphFindingsNotAList;
	const label = readTestLabelSent(input);
	if (typeof label === 'string') return label;
	const wording = readApproachRedraft(readText(input, 'approachId'), fields, label);
	if (typeof wording === 'string') return wording;
	const speaker = { accountId: caller.accountId, postedVia: postedViaChannels.claude };
	const redrafted = await redraftWithAccount(caller.supabase, wording, readText(input, 'whatChanged'), speaker);
	if (typeof redrafted === 'string') return redrafted;
	if (isLabelled(label)) await writeTestLabel(caller.supabase, wording.approachId, label);
	return `Rewritten${describeCoverage(redrafted)}. It waits at Ready to send on the Pipeline; nothing was sent.`;
}
