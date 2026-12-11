import type { SupabaseClient } from '@supabase/supabase-js';
import type { CustomerStatement } from '$lib/data/books/agedDebts/customerStatement';
import { customerPartyOf, howToPayOf, sellerPartyOf } from '$lib/data/books/invoiceDocumentOf';
import { blankOrganisationDetails } from '$lib/data/organisationRules';
import { findBooksSettings } from '$lib/server/books/booksSettings';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { readCustomerDebts } from './readCustomerDebts';

const statementQuote = 'the invoice numbers you are paying';

/** One customer's statement of account as at today, in the seller's name, or a refusal when the books hold no such customer. */
export async function readCustomerStatement(supabase: SupabaseClient, organisationId: string, customerId: unknown): Promise<CustomerStatement> {
	const { asAt, customer, debts } = await readCustomerDebts(supabase, organisationId, customerId);
	const [settings, organisation] = await Promise.all([findBooksSettings(supabase, organisationId), getOrganisation(supabase, organisationId)]);
	const seller = sellerPartyOf(organisation ?? blankOrganisationDetails, settings);
	return { asAt, seller, customer: customerPartyOf(customer), debts, howToPay: howToPayOf(settings, statementQuote) };
}
