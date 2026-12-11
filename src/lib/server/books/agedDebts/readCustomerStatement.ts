import type { SupabaseClient } from '@supabase/supabase-js';
import { emptyBands } from '$lib/data/books/agedDebts/ageBands';
import type { CustomerDebts } from '$lib/data/books/agedDebts/agedDebts';
import type { CustomerStatement } from '$lib/data/books/agedDebts/customerStatement';
import { customerPartyOf, howToPayOf, sellerPartyOf } from '$lib/data/books/invoiceDocumentOf';
import { validateRecordId } from '$lib/data/isUuid';
import { blankOrganisationDetails } from '$lib/data/organisationRules';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findBooksSettings } from '$lib/server/books/booksSettings';
import { findCustomer } from '$lib/server/books/customers';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { readAgedDebts } from './readAgedDebts';

const statementQuote = 'the invoice numbers you are paying';

const owingNothing = (customerId: string, customerName: string): CustomerDebts => ({ customerId, customerName, invoices: [], bands: emptyBands(), total: 0 });

/** One customer's statement of account as at today, in the seller's name, or a refusal when the books hold no such customer. */
export async function readCustomerStatement(supabase: SupabaseClient, organisationId: string, customerId: unknown): Promise<CustomerStatement> {
	const id = String(customerId ?? '');
	refuseWhen(validateRecordId('customerId', id));
	const [customer, aged, settings, organisation] = await Promise.all([
		findCustomer(supabase, organisationId, id),
		readAgedDebts(supabase, organisationId),
		findBooksSettings(supabase, organisationId),
		getOrganisation(supabase, organisationId)
	]);
	if (customer === null) throw new BooksRefusal(`No customer ${id} is in this organisation's books; list_customers lists them.`);
	const debts = aged.customers.find((owing) => owing.customerId === id) ?? owingNothing(id, customer.name);
	const seller = sellerPartyOf(organisation ?? blankOrganisationDetails, settings);
	return { asAt: aged.asAt, seller, customer: customerPartyOf(customer), debts, howToPay: howToPayOf(settings, statementQuote) };
}
