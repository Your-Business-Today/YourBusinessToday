import { describeCoverage } from '$lib/data/prospectLinks/describeCoverage';
import { draftApproach } from '$lib/server/approaches/draftApproach';
import { readDraftProspectApproachGuidance } from './approachGuidance';
import { approachTextProperties, approachTextRequired, paragraphFindingsNotAList, emailFieldsSent } from './approachTextInput';
import { objectSchema, readText, textField } from '../actionTypes';
import { readApproachWording } from '$lib/server/approaches/validateApproachDraft';
import { isLabelled } from '$lib/data/approaches/approachTestLabel';
import { labelApproachTest } from '$lib/server/approaches/labelApproachTest';
import { readTestLabelSent, testLabelProperties } from './approachTestLabelInput';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** A Claude's draft of an approach email, written from the firm's research; nothing here sends. */
export const approachActions: McpAction[] = [
	{
		name: 'draft_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'draft the approach email to a firm YBT picked, shaped by its five research findings without reciting them and naming the one behind each paragraph, ' +
			'one email regarding every firm it is linked with; ' +
			'it then waits at Ready to send on the Pipeline; refused until all five are kept; it sends nothing',
		readGuidance: (caller) => readDraftProspectApproachGuidance(caller.supabase),
		inputSchema: objectSchema(
			{ companyNumber: textField('The firm’s company number, as list_picked_prospects gives it'), ...approachTextProperties, ...testLabelProperties },
			['companyNumber', ...approachTextRequired]
		),
		run: async (caller, input) => draft(caller, input)
	}
];

async function draft(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const fields = emailFieldsSent(input);
	if (fields === null) return paragraphFindingsNotAList;
	const label = readTestLabelSent(input);
	if (typeof label === 'string') return label;
	const wording = readApproachWording(readText(input, 'companyNumber'), fields, label);
	if (typeof wording === 'string') return wording;
	const drafted = await draftApproach(caller.supabase, wording, caller.accountId);
	if (typeof drafted === 'string') return drafted;
	if (isLabelled(label)) await labelApproachTest(caller.supabase, wording.companyNumber, label);
	return `Drafted to ${drafted.toEmail} for ${wording.companyNumber}${describeCoverage(drafted)}, with the finding behind each paragraph. It waits at Ready to send: nothing goes until Send on the Pipeline, send_prospect_approach, or the weekday run when automatic sending is on.`;
}
