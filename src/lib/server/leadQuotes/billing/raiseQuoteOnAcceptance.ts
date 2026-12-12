import type { SupabaseClient } from '@supabase/supabase-js';
import type { DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import { getClient } from '$lib/server/clients/getClient';
import { getSwitchedOnModules } from '$lib/server/organisations/getSwitchedOnModules';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { quoteSendingTable } from '../sending/quoteSendingRecords';
import { raiseInvoiceFromQuote } from './raiseInvoiceFromQuote';

const booksModule = 'books';

async function quotedClientIdOf(supabase: SupabaseClient, requestId: string): Promise<string | null> {
	const { data, error } = await supabase.from(quoteSendingTable).select('lead_quotes (client_id)').eq('signing_request_id', requestId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error !== null) throw error;
	const quote = data === null ? null : (data as unknown as { lead_quotes: { client_id: string } | null }).lead_quotes;
	return quote === null ? null : quote.client_id;
}

async function raiseForRequest(supabase: SupabaseClient, request: DocumentSigningRequest): Promise<void> {
	const clientId = await quotedClientIdOf(supabase, request.id);
	const client = clientId === null ? null : await getClient(supabase, clientId);
	if (client === null) return;
	const { keptByOrganisationId: organisationId } = client;
	const modules = await getSwitchedOnModules(supabase, organisationId);
	if (!modules.includes(booksModule)) return;
	const raised = await raiseInvoiceFromQuote({ supabase, organisationId, client, raisedBy: request.sentBy }, {});
	if (typeof raised === 'string') console.info('An accepted quote raised nothing by itself', { requestId: request.id, reason: raised });
}

/**
 * Once the customer has signed a quote sent to be accepted, raises its billing by itself, as the person who sent it.
 * A quote that cannot be raised yet, such as one whose lines name no income account, waits for a press on its page;
 * nothing here ever stops the signing's own follow-up.
 */
export async function raiseQuoteOnAcceptance(supabase: SupabaseClient, request: DocumentSigningRequest): Promise<void> {
	try {
		await raiseForRequest(supabase, request);
	} catch (failure) {
		console.error('Raising an accepted quote by itself failed', { requestId: request.id, failure });
	}
}
