import { objectSchema, textField, type McpAction } from '../actionTypes';
import { moduleAction } from '../organisationModuleGate';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { findRegisteredClient } from '$lib/server/leadQuotes/fileQuoteForClient';
import { raiseInvoiceFromQuote } from '$lib/server/leadQuotes/billing/raiseInvoiceFromQuote';
import { describeRaisedFromQuote } from './describeQuoteBilling';
import { leadQuoteFields, quoteOrganisationField } from './leadQuoteFields';

const billingFields = {
	organisationId: quoteOrganisationField,
	clientId: leadQuoteFields.clientId,
	incomeAccountId: textField('The income account a priced line that names none posts to, as list_ledger_accounts gives its id; leave it out when every line names its own')
};

/** The connector's half of turning an accepted quote into its billing: the same command the quote's page and the acceptance run. */
export const quoteBillingActions: McpAction[] = [
	moduleAction('books', {
		name: 'raise_invoice_from_quote',
		area: 'clients',
		audience: 'everyone',
		isWrite: true,
		summary:
			"raise the billing of a company's accepted quote once: a draft invoice of its one-off lines and a billing schedule for each period its monthly, quarterly or yearly lines are charged",
		guidance:
			'The customer’s signature raises it by itself; run this when that could not, such as when a priced line names no income account. ' +
			'The Books customer for the company is added from the register when there is none. Nothing is issued or emailed: the invoice is a draft, and each schedule leaves its invoices as drafts.',
		inputSchema: objectSchema(billingFields, ['organisationId', 'clientId']),
		run: async (caller, input, organisation) => raise(caller, input, organisation)
	})
];

async function raise(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	const { supabase, accountId } = caller;
	const client = await findRegisteredClient(supabase, organisation.id, input.clientId);
	if (typeof client === 'string') return client;
	const raised = await raiseInvoiceFromQuote({ supabase, organisationId: organisation.id, client, raisedBy: accountId }, input);
	if (typeof raised === 'string') return `Nothing raised: ${raised}`;
	return describeRaisedFromQuote(client.name, raised);
}
