import { describePickedList, noSuchPickedFirm, pickingBand } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { describeEmailFinding } from '$lib/data/pickedProspects/pickedProspect';
import { pickedListings, type PickedListing } from '$lib/data/pickedProspects/pickedListing';
import { getPickedProspect, recordEmailFinding } from '$lib/server/pickedProspects/pickedProspectWriter';
import { mostPickedListed, readPickedProspects } from '$lib/server/pickedProspects/readPickedProspects';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { objectSchema, readOptionalFlag, readText, textField } from '../actionTypes';
import { readEmailFinding } from '$lib/server/pickedProspects/validateEmailFinding';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const needingEmailField = { type: 'boolean', description: 'True for only the firms nobody has looked for an email for yet, the longest waiting first' };
const readyToApproachField = { type: 'boolean', description: 'True for only the firms with an email that have never been drafted an approach and have not asked to be left alone, the longest waiting first' };
const flagRefusal = 'needingEmail and readyToApproach are each true or false, or left out, and at most one is true. Nothing was read.';

/** The firms YBT picks by itself, and the email a scheduled Claude finds for each on the firm's own pages. */
export const pickedProspectActions: McpAction[] = [
	{
		name: 'list_picked_prospects',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: `the firms YBT picked by itself to approach — ${pickingBand} — the newest first, each with why it was picked, whether it is a client already, and its email`,
		guidance:
			'Run on a schedule with needingEmail true to find their emails: for each firm, find its own website from its name and ' +
			'registered address, read its public pages (contact, about, the footer) and keep one business email address with the page ' +
			'it was read on, with record_prospect_email. When its own pages give none, record that, with the page looked at. ' +
			'Run it with readyToApproach true to draft approaches: draft_prospect_approach for each firm listed.',
		inputSchema: objectSchema({ needingEmail: needingEmailField, readyToApproach: readyToApproachField }),
		run: async (caller, input) => listPicked(caller, input)
	},
	{
		name: 'record_prospect_email',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: "keep the business email address found for a picked firm on its own public pages, with the page it was read on; or, with no email, that its pages give none",
		guidance:
			'Business-contact data only: an address the firm publishes for itself, such as office@ or the director’s work address on ' +
			'its own site. Never an address from somewhere else about a person, never a guess at a pattern, and never a page behind a ' +
			'login: LinkedIn, X, Facebook and Instagram are refused. Recording again replaces what was kept.',
		inputSchema: objectSchema(
			{
				companyNumber: textField('The firm’s company number, as list_picked_prospects gives it'),
				email: textField('The business email address, exactly as the page shows it; left out when the pages give none'),
				sourceUrl: textField('The public page the address was read on, or the page looked at when none was found')
			},
			['companyNumber', 'sourceUrl']
		),
		run: async (caller, input) => recordEmail(caller, input)
	}
];

async function listPicked(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const listing = readListing(input);
	if (listing === null) return flagRefusal;
	const prospects = await readPickedProspects(caller.supabase, listing, mostPickedListed);
	return describePickedList(prospects, listing);
}

/** The listing the flags ask for, or null when either is not a yes or no, or both are yes. */
function readListing(input: Record<string, unknown>): PickedListing | null {
	const isNeedingEmailOnly = readOptionalFlag(input, 'needingEmail');
	const isReadyToApproachOnly = readOptionalFlag(input, 'readyToApproach');
	const isEitherUnread = isNeedingEmailOnly === null || isReadyToApproachOnly === null;
	if (isEitherUnread || (isNeedingEmailOnly && isReadyToApproachOnly)) return null;
	if (isNeedingEmailOnly) return pickedListings.needingEmail;
	return isReadyToApproachOnly ? pickedListings.readyToApproach : pickedListings.all;
}

async function recordEmail(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumber = normaliseCompanyNumber(readText(input, 'companyNumber'));
	const numberRefusal = validateCompanyNumber(companyNumber);
	if (numberRefusal !== null) return numberRefusal;
	const finding = readEmailFinding(readText(input, 'email'), readText(input, 'sourceUrl'));
	if (typeof finding === 'string') return finding;
	const picked = await getPickedProspect(caller.supabase, companyNumber);
	if (picked === null) return noSuchPickedFirm;
	await recordEmailFinding(caller.supabase, companyNumber, finding, caller.accountId);
	return `Kept for ${companyNumber}: ${describeEmailFinding({ ...finding, emailSearchedAt: new Date().toISOString() })}.`;
}
