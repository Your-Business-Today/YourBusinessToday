import { approachLimits, approachesPerDay } from '$lib/data/approaches/approachRules';
import { draftApproach } from '$lib/server/approaches/draftApproach';
import { objectSchema, readText, textField } from '../actionTypes';
import { readApproachWording } from '$lib/server/approaches/validateApproachDraft';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const draftingGuidance =
	'Run on a schedule after list_picked_prospects with readyToApproach true. For each firm, read its own public pages and ' +
	'what list_picked_prospects says of it, then write one short, plain approach from Your Business Today: what the firm ' +
	'does, one piece of its work we could take off its people, and an ask for a short call. Any trade. No attachments, no ' +
	'links, no sign-off block: the site adds who we are and the opt-out line beneath every email. This only drafts: the ' +
	'email waits in the open batch for staff to review on the Approaches page, or for the daily run when automatic ' +
	`sending is on, and at most ${approachesPerDay} go in a day.`;

/** A scheduled Claude's draft of an approach email, kept in the open batch for review; nothing here sends. */
export const approachActions: McpAction[] = [
	{
		name: 'draft_prospect_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'draft the approach email to a firm YBT picked, into the open batch staff review before anything is sent; it sends nothing',
		guidance: draftingGuidance,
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
