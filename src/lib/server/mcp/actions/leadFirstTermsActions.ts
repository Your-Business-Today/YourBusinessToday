import { currentFirstTermsVersion, makeFirstTermsLinkActionName } from '$lib/data/leadFirstTerms/firstTermsVersion';
import { isRefusal } from '$lib/server/portal/portalFormReading';
import { makeFirstTermsLink } from '$lib/server/leadFirstTerms/makeFirstTermsLink';
import { describeMadeLink } from '$lib/server/leadFirstTerms/describeMadeLink';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const leadFirstTermsGuidance =
	`Before anything reads a lead's systems, the lead accepts short first terms on Your Business Today's link: what is read, why, ` +
	`and that it is deleted if they do not go ahead. This makes the lead's link to version ${currentFirstTermsVersion}, or gives back ` +
	'the one already made. It sends nothing: copy the link and send it to the lead yourself. The lead accepts on the link by giving ' +
	'their own name and role. Nobody accepts for them, on the site or here. Until they have, every workflow map run, domain run and ' +
	"check, brain filing and file upload for the lead's organisation is refused. read_client shows where the first terms stand.";

export const leadFirstTermsActions: McpAction[] = [
	{
		name: makeFirstTermsLinkActionName,
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: "make a lead's link to Your Business Today's first terms, which it accepts before anything reads its systems, or give back the one already made",
		guidance: leadFirstTermsGuidance,
		inputSchema: objectSchema({ clientId: textField('The lead, as list_clients gives its id') }, ['clientId']),
		run: async (caller, input) => makeLinkForLead(caller, input)
	}
];

async function makeLinkForLead(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const request = { clientId: readText(input, 'clientId'), actorAccountId: caller.accountId };
	const made = await makeFirstTermsLink(caller.supabase, request);
	if (isRefusal(made)) return made.refusal;
	return describeMadeLink(made);
}
