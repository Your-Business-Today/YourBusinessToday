import { draftApproach } from '$lib/server/approaches/draftApproach';
import { draftProspectApproachGuidance } from './approachGuidance';
import { approachTextProperties, approachTextRequired, paragraphFindingsNotAList, emailFieldsSent } from './approachTextInput';
import { objectSchema, readText, textField } from '../actionTypes';
import { readApproachWording } from '$lib/server/approaches/validateApproachDraft';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** A Claude's draft of an approach email, written from the firm's research and kept in the open batch; nothing here sends. */
export const approachActions: McpAction[] = [
	{
		name: 'draft_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'draft the approach email to a firm YBT picked, written from its five research findings and naming the one each paragraph used, ' +
			'into the open batch; refused until all five are kept; it sends nothing',
		guidance: draftProspectApproachGuidance,
		inputSchema: objectSchema(
			{ companyNumber: textField('The firm’s company number, as list_picked_prospects gives it'), ...approachTextProperties },
			['companyNumber', ...approachTextRequired]
		),
		run: async (caller, input) => draft(caller, input)
	}
];

async function draft(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const fields = emailFieldsSent(input);
	if (fields === null) return paragraphFindingsNotAList;
	const wording = readApproachWording(readText(input, 'companyNumber'), fields);
	if (typeof wording === 'string') return wording;
	const drafted = await draftApproach(caller.supabase, wording, caller.accountId);
	if (typeof drafted === 'string') return drafted;
	return `Drafted to ${drafted.toEmail} for ${wording.companyNumber}, in the open batch, with the finding behind each paragraph. Nothing is sent until the batch is approved or automatic sending is on.`;
}
