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
const needingResearchField = { type: 'boolean', description: 'True for only the firms not yet sent an approach whose five research findings are not all kept, a waiting draft to be redrafted from them, the longest waiting first' };
const readyToApproachField = {
	type: 'boolean',
	description: 'True for only the firms with all five findings and an email that have never been drafted an approach and have not asked to be left alone, the longest waiting first'
};
const flagRefusal = 'needingEmail, needingResearch and readyToApproach are each true or false, or left out, and at most one is true. Nothing was read.';

/** The firms YBT picks by itself, and the email a scheduled Claude finds for each on the firm's own pages. */
export const pickedProspectActions: McpAction[] = [
	{
		name: 'list_picked_prospects',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: `the firms YBT picked by itself to approach — ${pickingBand} — the newest first, each with why it was picked, whether it is a client already, its email and how much of its research is kept`,
		guidance:
			'The weekday run works in this order. First, with needingEmail true: for each firm, find its own website from its name ' +
			'and registered address, read its public pages (contact, about, the footer) and keep one business email address with the ' +
			'page it was read on, with record_prospect_email; when its own pages give none, record that, with the page looked at. A firm whose pages show it breaks a picking rule (a person is the product, it builds systems, rules run it, little information moves) is skipped with skip_prospect, naming the rule, and nothing more is done for it. ' +
			'Then find_linked_prospects, called until it answers that every firm is read, so firms that are one business are linked ' +
			'before anything is written to them. Second, with needingResearch true: for each firm, read_prospect_research says which of the five findings are missing, ' +
			'and each is read from its own page and kept with save_prospect_finding; read_pipeline for the firm lists what was added ' +
			'by hand not read yet, which is read first and marked with mark_prospect_context_read once filed, and each director not on ' +
			'the People register is added with add_officer_as_person. Research before any email: no draft is taken ' +
			'until all five are kept. Third, with readyToApproach true: read_prospect_research again, then draft_prospect_approach ' +
			'written from the findings for each firm listed. A firm at Researching whose email was written before the research, or ' +
			'before something was added, is rewritten from the findings with redraft_prospect_approach.',
		inputSchema: objectSchema({ needingEmail: needingEmailField, needingResearch: needingResearchField, readyToApproach: readyToApproachField }),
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
			'login: LinkedIn, X, Facebook and Instagram are refused. An address at a free mailbox provider such as gmail.com is refused: ' +
			'a firm with no domain of its own is not approached, so record no email. Recording again replaces what was kept.',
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

const listingFlags: [string, PickedListing][] = [
	['needingEmail', pickedListings.needingEmail],
	['needingResearch', pickedListings.needingResearch],
	['readyToApproach', pickedListings.readyToApproach]
];

/** The listing the flags ask for, or null when any is not a yes or no, or more than one is yes. */
function readListing(input: Record<string, unknown>): PickedListing | null {
	const answers = listingFlags.map(([field, listing]) => ({ isAsked: readOptionalFlag(input, field), listing }));
	const isAnyUnread = answers.some(({ isAsked }) => isAsked === null);
	const asked = answers.filter(({ isAsked }) => isAsked === true);
	if (isAnyUnread || asked.length > 1) return null;
	const [only] = asked;
	return only === undefined ? pickedListings.all : only.listing;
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
