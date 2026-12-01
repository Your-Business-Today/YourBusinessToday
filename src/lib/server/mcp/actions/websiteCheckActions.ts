import { checkClientWebsite } from '$lib/server/websiteChecks/checkClientWebsite';
import { describeWebsiteCheck, isWebsitePitch, type WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';
import type { Client } from '$lib/server/clients/clientRecord';
import { findLatestWebsiteChecks } from '$lib/server/websiteChecks/websiteCheckStore';
import { getClient } from '$lib/server/clients/getClient';
import { listClientsKeptBy } from '$lib/server/clients/listClients';
import { noSuchClient } from './describeClient';
import { approvedStage } from '$lib/data/prospectApproval';
import { objectSchema, readText, textField } from '../actionTypes';
import { salesNotSwitchedOn, salesOrganisationField, salesOrganisationOf } from './salesOrganisation';
import { validateRecordId } from '$lib/data/isUuid';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

export const websiteCheckActions: McpAction[] = [
	{
		name: 'check_client_website',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: "check one client's website now — down or parked, HTTPS, mobile friendly, speed, out of date, contact route, broken links, title and description — and keep its score out of 100 and the reasons",
		guidance:
			'Every lead moved to Prospect is checked as it moves, and every Prospect again each 90 days, so run this ' +
			'only when a site has changed or a check is wanted now. A Prospect scoring under 70 is flagged for a website pitch.',
		inputSchema: objectSchema({ clientId: textField('The client id, as list_clients gives it') }, ['clientId']),
		run: async (caller, input) => checkOneWebsite(caller, readText(input, 'clientId'))
	},
	{
		name: 'list_website_pitch_prospects',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: "the Prospects on an organisation's register whose website checked out weak, flagged for a website pitch, with the score and the reasons, Your Business Today's own unless another is named",
		inputSchema: objectSchema({ organisationId: salesOrganisationField }),
		run: async (caller, input) => listPitchProspects(caller, input)
	}
];

async function checkOneWebsite(caller: McpCaller, clientId: string): Promise<string> {
	const refusal = validateRecordId('clientId', clientId);
	if (refusal !== null) return refusal;
	const client = await getClient(caller.supabase, clientId);
	if (client === null) return noSuchClient;
	const check = await checkClientWebsite(caller.supabase, client, caller.accountId);
	return `${client.name}: ${describeWebsiteCheck(check)}.`;
}

async function listPitchProspects(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await salesOrganisationOf(caller, input);
	if (organisation === null) return salesNotSwitchedOn;
	const prospects = await listClientsKeptBy(caller.supabase, organisation.id, [approvedStage]);
	const checks = await findLatestWebsiteChecks(caller.supabase, prospects.map((prospect) => prospect.id));
	const lines = prospects.flatMap((prospect) => describePitch(prospect, checks.get(prospect.id) ?? null));
	const uncheckedCount = prospects.filter((prospect) => !checks.has(prospect.id)).length;
	const unchecked = uncheckedCount === 0 ? '' : `\n${uncheckedCount} Prospect(s) not checked yet: they are checked overnight.`;
	if (lines.length === 0) return `No Prospect on ${organisation.name}'s register is flagged for a website pitch.${unchecked}`;
	return `${lines.join('\n')}${unchecked}`;
}

function describePitch(prospect: Client, check: WebsiteCheck | null): string[] {
	if (check === null || !isWebsitePitch(prospect.stage, check)) return [];
	return [`${prospect.name} — id ${prospect.id} — ${describeWebsiteCheck(check)}`];
}
