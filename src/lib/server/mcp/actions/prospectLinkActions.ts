import { decideLink, describeDecision } from '$lib/server/prospectLinks/decideLink';
import { describeLinkSearch } from '$lib/data/prospectLinks/describeLinkSearch';
import { findLinkedProspects } from '$lib/server/prospectLinks/findLinkedProspects';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const pairSchema = objectSchema(
	{
		companyNumber: textField('One firm’s company number, as read_pipeline gives it'),
		otherCompanyNumber: textField('The other firm’s company number')
	},
	['companyNumber', 'otherCompanyNumber']
);

/** Picked firms that are one business under more than one company: found, linked and unlinked, as the Pipeline does. */
export const prospectLinkActions: McpAction[] = [
	{
		name: 'find_linked_prospects',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary:
			'reads from Companies House the directors of the next picked firms not read yet and keeps them, so firms sharing a director are linked, ' +
			'and skips any whose filings show red flags, then lists every group of picked firms linked as one business; it sends nothing',
		guidance:
			'Picked firms are linked by themselves when they share a contact email, a business email domain or a current ' +
			'director. Call it again until it answers that every firm’s directors are read. One email is written regarding ' +
			'all the firms of a group, and an email written for one of them alone goes back to Researching to be rewritten. ' +
			'A firm whose last three years of filings hold a gazette notice of strike-off, two or more sets of accounts filed ' +
			'on one day, or two or more directors gone is skipped by itself, with its red flags kept on its card.',
		inputSchema: objectSchema({}),
		run: async (caller) => describeLinkSearch(await findLinkedProspects(caller.supabase, caller.accountId))
	},
	{
		name: 'link_prospects',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'links two picked firms as the same business, as Link on a firm’s card does, so one email is written regarding both',
		guidance: 'When the person says two firms are one business and nothing kept shows it, or after they were unlinked by mistake.',
		inputSchema: pairSchema,
		run: async (caller, input) => decide(caller, input, true)
	},
	{
		name: 'unlink_prospects',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'records that two picked firms are not the same business, as Unlink on a firm’s card does, whatever email or director they share',
		guidance: 'When the person says two linked firms are run apart. Firms still joined through a third stay in one group.',
		inputSchema: pairSchema,
		run: async (caller, input) => decide(caller, input, false)
	}
];

async function decide(caller: McpCaller, input: Record<string, unknown>, isLinked: boolean): Promise<string> {
	const written: [string, string] = [readText(input, 'companyNumber'), readText(input, 'otherCompanyNumber')];
	const pair = await decideLink(caller.supabase, written, isLinked, caller.accountId);
	return typeof pair === 'string' ? pair : describeDecision(pair, isLinked);
}
