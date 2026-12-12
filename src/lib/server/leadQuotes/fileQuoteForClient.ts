import type { SupabaseClient } from '@supabase/supabase-js';
import { validateRecordId } from '$lib/data/isUuid';
import { trimmedText } from '$lib/data/trimmedText';
import { findChartOfAccounts } from '$lib/server/books/chartOfAccounts';
import { getClient } from '$lib/server/clients/getClient';
import type { Client } from '$lib/server/clients/clientRecord';
import { findVatSetup } from '$lib/server/organisations/findVatSetup';
import { fileLeadQuote } from './fileLeadQuote';
import { quoteChartRefusal } from './quoteChartRefusal';
import { withdrawEarlierQuoteLinks } from './sending/withdrawEarlierQuoteLinks';
import { validateLeadQuote } from './validateLeadQuote';

/** A quote filed: the company it is for, the version it took, its title, how many lines it holds and how many earlier links it withdrew. */
export type FiledQuote = { clientName: string; version: number; title: string; lineCount: number; withdrawnCount: number };

export const noSuchQuotedCompany = "No company with that clientId is on this organisation's register; list_quotes lists them.";

/**
 * Files a whole new version of the quote for a company on the organisation's register, the one command the page and
 * the connector both run: every value checked against its column, the VAT from the organisation's own VAT setup, and
 * every account and cost centre a line names checked to be the organisation's own. A link to an earlier version still
 * waiting on the customer is withdrawn. Answers why when it files nothing.
 */
export async function fileQuoteForClient(service: SupabaseClient, organisationId: string, input: Record<string, unknown>, filedBy: string): Promise<FiledQuote | string> {
	const client = await findRegisteredClient(service, organisationId, input.clientId);
	if (typeof client === 'string') return client;
	const [vatSetup, chart] = await Promise.all([findVatSetup(service, organisationId), findChartOfAccounts(service, organisationId)]);
	const quote = validateLeadQuote({ ...input, clientId: client.id }, vatSetup);
	if (typeof quote === 'string') return quote;
	const chartRefusal = quoteChartRefusal(quote.lines, chart);
	if (chartRefusal !== null) return chartRefusal;
	const version = await fileLeadQuote(service, quote, filedBy);
	const withdrawnCount = await withdrawEarlierQuoteLinks(service, client.id, version, filedBy);
	const { title, lines } = quote;
	return { clientName: client.name, version, title, lineCount: lines.length, withdrawnCount };
}

/** The company with that id on the organisation's register, or why there is none. */
export async function findRegisteredClient(service: SupabaseClient, organisationId: string, clientId: unknown): Promise<Client | string> {
	const id = trimmedText(clientId);
	const refusal = validateRecordId('clientId', id);
	if (refusal !== null) return refusal;
	const client = await getClient(service, id);
	if (client === null || client.keptByOrganisationId !== organisationId) return noSuchQuotedCompany;
	return client;
}
