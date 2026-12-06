import { describeApprovalsOf } from '$lib/server/clients/describeApprovalsOf';
import { broughtInByName } from '$lib/data/broughtInByName';
import { getStaffDirectory } from '$lib/server/projects/getStaffDirectory';
import { describeClientInFull, noSuchClient } from './describeClient';
import { describeClientEvents } from './describeClientEvents';
import { getClient } from '$lib/server/clients/getClient';
import { getContactsForClient } from '$lib/server/clients/getContactsForClient';
import { getEventsForClient } from '$lib/server/clients/getEventsForClient';
import { getProjectsForClient } from '$lib/server/clients/getProjectsForClient';
import { getConversationsForClient } from '$lib/server/leadConversations/getConversationsForClient';
import { getEmailsForClient } from '$lib/server/filedEmails/getFiledEmails';
import { filedEmailLimits } from '$lib/data/filedEmailRules';
import { readLeadQuote } from '$lib/server/leadQuotes/readLeadQuote';
import { getPremisesForClient } from '$lib/server/premises/getPremisesForClient';
import { findOrganisationLinkOfClient } from '$lib/server/onboarding/organisationLinks';
import { readFirstTermsLinksOfClient } from '$lib/server/leadFirstTerms/readFirstTermsLinks';
import { describeLeadFirstTerms } from './describeLeadFirstTerms';
import { readClientResearchGuidance } from './companyResearchGuidance';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const clientIdField = textField('The client id, as given by list_clients');

export const clientDetailActions: McpAction[] = [
	{
		name: 'read_client',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'one client in full, with their company profile, where they trade and on what phone number when they were made from a premises, their contacts, every conversation logged with them, their latest quote, the latest emails filed under them and the projects we run for them',
		guidance: readClientResearchGuidance,
		inputSchema: objectSchema({ clientId: clientIdField }, ['clientId']),
		run: async (caller, input) => readClientInFull(caller, readText(input, 'clientId'))
	},
	{
		name: 'read_client_history',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'the event ledger for one client, newest first',
		inputSchema: objectSchema({ clientId: clientIdField }, ['clientId']),
		run: async (caller, input) => readHistoryForClient(caller, readText(input, 'clientId'))
	}
];

async function readClientInFull(caller: McpCaller, clientId: string): Promise<string> {
	const client = await getClient(caller.supabase, clientId);
	if (client === null) return noSuchClient;
	const [contacts, projects, conversations, staffMembers, premises, emails, quote, organisation, firstTermsLinks] = await Promise.all([
		getContactsForClient(caller.supabase, client.id),
		getProjectsForClient(caller.supabase, client.id),
		getConversationsForClient(caller.supabase, client.id),
		getStaffDirectory(caller.supabase),
		getPremisesForClient(caller.supabase, client.id),
		getEmailsForClient(caller.supabase, client.id, filedEmailLimits.mostShownToClaude),
		readLeadQuote(caller.supabase, client.id),
		findOrganisationLinkOfClient(caller.supabase, client.id),
		readFirstTermsLinksOfClient(caller.supabase, client.id)
	]);
	const broughtInBy = broughtInByName(staffMembers, client.ownerId);
	const approval = (await describeApprovalsOf(caller.supabase, [client])).get(client.id) ?? '';
	const firstTerms = describeLeadFirstTerms(client, firstTermsLinks);
	return describeClientInFull({ client, broughtInBy, approval, organisation, firstTerms, premises }, { contacts, projects, conversations, emails, quote });
}

async function readHistoryForClient(caller: McpCaller, clientId: string): Promise<string> {
	const client = await getClient(caller.supabase, clientId);
	if (client === null) return noSuchClient;
	const events = await getEventsForClient(caller.supabase, client.id);
	return `${client.name}\n${describeClientEvents(events)}`;
}
