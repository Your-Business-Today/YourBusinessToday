import { approachLimits } from '$lib/data/approaches/approachRules';
import { draftApproach } from '$lib/server/approaches/draftApproach';
import { draftProspectApproachGuidance } from './approachGuidance';
import { objectSchema, readText, textField } from '../actionTypes';
import { readApproachWording } from '$lib/server/approaches/validateApproachDraft';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

/** A scheduled Claude's draft of an approach email, kept in the open batch for review; nothing here sends. */
export const approachActions: McpAction[] = [
	{
		name: 'draft_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'draft the approach email to a firm YBT picked, into the open batch staff review before anything is sent; it sends nothing',
		guidance: draftProspectApproachGuidance,
		inputSchema: objectSchema(
			{
				companyNumber: textField('The firm’s company number, as list_picked_prospects gives it'),
				subject: textField(`The email’s subject line, at most ${approachLimits.longestSubject} characters`),
				body: textField(`The email’s words as plain text, a blank line between paragraphs, at most ${approachLimits.longestBody} characters`)
			},
			['companyNumber', 'subject', 'body']
		),
		run: async (caller, input) => draft(caller, input)
	}
];

async function draft(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const wording = readApproachWording(readText(input, 'companyNumber'), readText(input, 'subject'), readText(input, 'body'));
	if (typeof wording === 'string') return wording;
	const drafted = await draftApproach(caller.supabase, wording, caller.accountId);
	if (typeof drafted === 'string') return drafted;
	return `Drafted to ${drafted.toEmail} for ${wording.companyNumber}, in the open batch. Nothing is sent until the batch is approved or automatic sending is on.`;
}
