import { emailAddressLimits, readEmailAddressList } from '$lib/data/emailAddressList';
import { findOrganisationRecordsForEmail } from '$lib/server/organisationMailboxes/findOrganisationRecordsForEmail';
import { listOrganisationMailboxes } from '$lib/server/organisationMailboxes/organisationMailboxes';
import { nameMailbox } from '$lib/server/organisationMailboxes/nameMailbox';
import { manageableOrganisation, noSuchOrganisation, notAnOrganisationManager, reachableOrganisation } from '../organisationAccess';
import { describeOrganisationMailboxes, describeOrganisationRecordsForEmail } from './describeOrganisationMailboxes';
import { organisationIdField } from './organisationDetailsFields';
import { objectSchema, readText, textField, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const addressesField = 'addresses';

const addressesSchema = {
	type: 'array',
	items: { type: 'string', maxLength: emailAddressLimits.longestAddress },
	minItems: 1,
	maxItems: emailAddressLimits.mostAddresses,
	description: `The from, to and cc of one email, at most ${emailAddressLimits.mostAddresses}`
};

export const organisationMailboxActions: McpAction[] = [
	{
		name: 'list_organisation_mailboxes',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "list the mailboxes an organisation has named for triage, so its Claude knows which inboxes it works",
		inputSchema: objectSchema({ organisationId: organisationIdField }, ['organisationId']),
		run: async (caller, input) => {
			const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
			if (organisation === null) return noSuchOrganisation;
			return describeOrganisationMailboxes(organisation, await listOrganisationMailboxes(caller.supabase, organisation.id));
		}
	},
	{
		name: 'name_organisation_mailbox',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "name a mailbox of an organisation for triage, so its Claude triages it and files its emails under the organisation's own customers, suppliers and leads",
		guidance: 'Name only a mailbox the person says is the organisation\'s, in their words. A mailbox is triaged for one organisation.',
		inputSchema: objectSchema({ organisationId: organisationIdField, mailbox: textField('The mailbox, such as office@example.com') }, ['organisationId', 'mailbox']),
		run: async (caller, input) => nameTheMailbox(caller, input)
	},
	{
		name: 'find_organisation_records_for_email',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "who the addresses of one email are among an organisation's own customers, suppliers and leads, with the ids to file it under",
		guidance:
			'Give the from, to and cc of one email read in a mailbox the organisation named. A record held at the address comes first; failing that, ' +
			'one at the same company domain. Nobody held means a new lead or nothing to file: never guess a record.',
		inputSchema: objectSchema({ organisationId: organisationIdField, [addressesField]: addressesSchema }, ['organisationId', addressesField]),
		run: async (caller, input) => {
			const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
			if (organisation === null) return noSuchOrganisation;
			const list = readEmailAddressList(addressesField, input[addressesField]);
			if ('refusal' in list) return list.refusal;
			return describeOrganisationRecordsForEmail(await findOrganisationRecordsForEmail(caller.supabase, organisation.id, list.addresses));
		}
	}
];

async function nameTheMailbox(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return notAnOrganisationManager;
	const named = await nameMailbox(caller.supabase, organisation.id, input.mailbox, caller.accountId);
	if ('refusal' in named) return named.refusal;
	const { mailbox } = named;
	return `${mailbox} is named for triage by ${organisation.name}. Run "Triage ${mailbox} with Your Business Today" to work it.`;
}
