import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { objectSchema, textField, type McpAction } from '../actionTypes';
import { moduleAction } from '../organisationModuleGate';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { findRegisteredClient } from '$lib/server/leadQuotes/fileQuoteForClient';
import { sendQuoteForAcceptance } from '$lib/server/leadQuotes/sending/sendQuoteForAcceptance';
import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';
import { leadQuoteFields, quoteOrganisationField } from './leadQuoteFields';

const sendingFields = {
	organisationId: quoteOrganisationField,
	clientId: leadQuoteFields.clientId,
	signerName: textField(`The person at the company who accepts the quote, at most ${limits.longestSignerName} characters`),
	signerEmail: textField('Their email address, where the link goes'),
	message: textField(`A note sent with the link, at most ${limits.longestMessage} characters; leave it out for none`)
};

/** The connector's half of sending a quote to be accepted: the same command the quote's page runs. */
export const quoteSendingActions: McpAction[] = [
	moduleAction('sales', {
		name: 'send_quote_for_acceptance',
		area: 'clients',
		audience: 'everyone',
		isWrite: true,
		summary: sendsEmailFrom(
			emailSenders.theCompanysOwnAddressElseYourBusinessToday,
			"send the latest version of a company's quote to the person who accepts it, by a one-time link where they sign it or decline it with a reason"
		),
		guidance:
			'Run it only on the person’s yes, once they have seen who it goes to and what it says. The link stays open until the day the quote stands until. ' +
			'A version is sent once: a change the customer asks for is a new version (file_lead_quote), which withdraws the link to the one before. ' +
			'The seller is emailed when the customer signs or declines, and the signed copy is kept on the organisation’s documents. read_lead_quote says where it stands.',
		inputSchema: objectSchema(sendingFields, ['organisationId', 'clientId', 'signerName', 'signerEmail']),
		run: async (caller, input, organisation) => sendQuote(caller, input, organisation)
	})
];

async function sendQuote(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	const { supabase: service, accountId } = caller;
	const client = await findRegisteredClient(service, organisation.id, input.clientId);
	if (typeof client === 'string') return client;
	const [account] = await getAccountsById(service, [accountId]);
	if (account === undefined) return 'Your account could not be read, so nothing was sent.';
	const sender = { service, organisationId: organisation.id, organisationName: organisation.name, client, account };
	const sent = await sendQuoteForAcceptance(sender, input);
	if (typeof sent === 'string') return `Not sent: ${sent}`;
	const { version, request, delivery } = sent;
	const [signer] = request.signers;
	return `Sent version ${version} of the quote for ${client.name} to ${signer.name} <${signer.email}>: email ${delivery}. The link stays open until ${request.expiresOn}.`;
}
