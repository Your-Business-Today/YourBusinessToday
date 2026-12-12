import type { SupabaseClient } from '@supabase/supabase-js';
import type { DocumentParty } from '$lib/data/books/invoiceDocument';
import { sellerPartyOf } from '$lib/data/books/invoiceDocumentOf';
import type { LeadQuote, LeadQuoteVersion } from '$lib/data/leadQuoteRules';
import { blankOrganisationDetails } from '$lib/data/organisationRules';
import { findBooksSettings } from '$lib/server/books/booksSettings';
import type { Client } from '$lib/server/clients/clientRecord';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { listLeadQuoteVersions, readLeadQuote } from './readLeadQuote';

/** A quote as its page and its PDF show it: from the seller, in its own name and details, to the company, with every version filed. */
export type QuoteDocument = { seller: DocumentParty; companyName: string; quote: LeadQuote | null; versions: LeadQuoteVersion[] };

/** The quote for a company on the organisation's register, the version named or the latest, read with the client it is given. */
export async function findQuoteDocument(supabase: SupabaseClient, organisationId: string, client: Client, version: number | null): Promise<QuoteDocument> {
	const [seller, quote, versions] = await Promise.all([
		findQuoteSeller(supabase, organisationId),
		readLeadQuote(supabase, client.id, version),
		listLeadQuoteVersions(supabase, client.id)
	]);
	return { seller, companyName: client.name, quote, versions };
}

/** The organisation as its quotes name it, the same way its invoices do: its trading name, address, email and company facts. */
async function findQuoteSeller(supabase: SupabaseClient, organisationId: string): Promise<DocumentParty> {
	const [organisation, settings] = await Promise.all([getOrganisation(supabase, organisationId), findBooksSettings(supabase, organisationId)]);
	return sellerPartyOf(organisation ?? blankOrganisationDetails, settings);
}
