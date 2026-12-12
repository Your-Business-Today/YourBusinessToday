import { fileQuoteForClient, findRegisteredClient } from '$lib/server/leadQuotes/fileQuoteForClient';
import { listRegisterQuotes } from '$lib/server/leadQuotes/listRegisterQuotes';
import { listLeadQuoteVersions, readLeadQuote } from '$lib/server/leadQuotes/readLeadQuote';
import { readQuoteSendingShown } from '$lib/server/leadQuotes/sending/quoteSendingRecords';
import { quoteSendingSentence } from '$lib/data/quotes/quoteSendingWords';
import { findQuoteInvoicing } from '$lib/server/leadQuotes/billing/quoteInvoicingRecords';
import { describeQuoteInvoicing } from './describeQuoteBilling';
import { describeLeadQuote, describeRegisterQuotes, noQuoteFiled } from './describeLeadQuote';
import { leadQuoteFields, leadQuoteVersionField, quoteOrganisationField } from './leadQuoteFields';
import { objectSchema } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import { moduleAction } from '../organisationModuleGate';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

export const leadQuoteGuidance =
	'A quote is what a company on the register is offered: its lines in order, each a stage or a service with what it delivers, when and its fee. ' +
	'Price a line with its quantity and unitPrice, a discountPercent when there is one, and the incomeAccountId and costCentreId an invoice raised from it posts to; ' +
	'or, for a stage not priced yet, no figures and a feeNote such as "Priced before it starts". feeBasis says whether it is charged once (fixed), monthly, quarterly, yearly or daily. ' +
	"VAT comes from the organisation's VAT setup: leave vatRate out for its default. Every figure comes from the person or their rates, never from you. " +
	"Each filing is the next numbered version and never changes one already filed, so give the whole quote each time: read_lead_quote first and carry every line forward. File it on the person's yes. " +
	'Every value is checked against its limit and refused, never cut.';

const versionRefusal = 'The version is a whole number from 1, as read_lead_quote lists them; leave it out for the latest.';

export const leadQuoteActions: McpAction[] = [
	moduleAction('sales', {
		name: 'file_lead_quote',
		area: 'clients',
		audience: 'everyone',
		isWrite: true,
		summary: "file a whole new version of the quote for a company on an organisation's register: its priced lines, the VAT on each, the introduction and the terms",
		guidance: leadQuoteGuidance,
		inputSchema: objectSchema({ organisationId: quoteOrganisationField, ...leadQuoteFields }, ['organisationId', 'clientId', 'title', 'preparedOn', 'lines']),
		run: async (caller, input, organisation) => fileQuote(caller, input, organisation)
	}),
	moduleAction('sales', {
		name: 'read_lead_quote',
		area: 'clients',
		audience: 'everyone',
		isWrite: false,
		summary: "read the quote for a company on an organisation's register, the latest version or one named, with every line, its fee and VAT, the totals, the terms and the versions filed",
		guidance: 'A company starts with no quote: its first filing is version 1. The page Quotes in the organisation shows it, and downloads it as a PDF.',
		inputSchema: objectSchema(
			{ organisationId: quoteOrganisationField, clientId: leadQuoteFields.clientId, version: leadQuoteVersionField },
			['organisationId', 'clientId']
		),
		run: async (caller, input, organisation) => readQuote(caller, input, organisation)
	}),
	moduleAction('sales', {
		name: 'list_quotes',
		area: 'clients',
		audience: 'everyone',
		isWrite: false,
		summary: "list the companies on an organisation's register, each with its latest quote's version and title, or that it has none yet",
		inputSchema: objectSchema({ organisationId: quoteOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) => describeRegisterQuotes(organisation.name, await listRegisterQuotes(caller.supabase, organisation.id))
	})
];

async function fileQuote(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	const filed = await fileQuoteForClient(caller.supabase, organisation.id, input, caller.accountId);
	if (typeof filed === 'string') return filed;
	const withdrawn = filed.withdrawnCount === 0 ? '' : ' The link to the version before no longer opens: send this one with send_quote_for_acceptance.';
	return `Filed version ${filed.version} of the quote for ${filed.clientName}: ${filed.title}, ${filed.lineCount} line(s). read_lead_quote reads it back.${withdrawn}`;
}

async function readQuote(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	const version = readVersion(input.version);
	if (version === undefined) return versionRefusal;
	const client = await findRegisteredClient(caller.supabase, organisation.id, input.clientId);
	if (typeof client === 'string') return client;
	const [quote, versions] = await Promise.all([
		readLeadQuote(caller.supabase, client.id, version),
		listLeadQuoteVersions(caller.supabase, client.id)
	]);
	if (quote === null) return version === null ? `${client.name}: ${noQuoteFiled}` : `${client.name} has no version ${version}.`;
	const [sending, invoicing] = await Promise.all([readQuoteSendingShown(caller.supabase, quote.id), findQuoteInvoicing(caller.supabase, quote.id)]);
	const standing = `With the customer: ${quoteSendingSentence(sending)}`;
	return [describeLeadQuote(client.name, quote, versions), standing, describeQuoteInvoicing(invoicing)].join('\n');
}

/** The version asked for, null for the latest, or undefined when what was given is not a version number. */
function readVersion(given: unknown): number | null | undefined {
	if (given === undefined || given === null || given === '') return null;
	const version = Number(given);
	const isVersionNumber = Number.isInteger(version) && version >= 1;
	return isVersionNumber ? version : undefined;
}
