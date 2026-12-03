import { approachTextProperties, approachTextRequired, paragraphFindingsNotAList, emailFieldsSent } from './approachTextInput';
import { objectSchema, readText, textField } from '../actionTypes';
import { readApproachRedraft } from '$lib/server/approaches/validateApproachRedraft';
import { redraftApproach } from '$lib/server/approaches/redraftApproach';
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
			'replace the subject and body of one approach email not yet sent, written from its firm’s five research findings; ' +
			'refused until all five are kept; it sends nothing',
		guidance:
			'read_prospect_research for the firm first, and keep any finding still missing with save_prospect_finding. Then write the ' +
			'new email from the findings as draft_prospect_approach’s guidance says, taking in what the person added, and name ' +
			'the finding each paragraph used. An email written before the research is rewritten this way. It then waits at Ready to send.',
		inputSchema: objectSchema(
			{
				approachId: textField('The email’s approach id, as read_pipeline for the firm or the prompt copied from its card gives it'),
				...approachTextProperties
			},
			['approachId', ...approachTextRequired]
		),
		run: async (caller, input) => redraft(caller, input)
	}
];

async function redraft(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const fields = emailFieldsSent(input);
	if (fields === null) return paragraphFindingsNotAList;
	const wording = readApproachRedraft(readText(input, 'approachId'), fields);
	if (typeof wording === 'string') return wording;
	const refusal = await redraftApproach(caller.supabase, wording, caller.accountId);
	if (refusal !== null) return refusal;
	return 'Rewritten. It waits at Ready to send on the Pipeline; nothing was sent.';
}
