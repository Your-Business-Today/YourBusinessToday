import type { SupabaseClient } from '@supabase/supabase-js';
import { serviceCostRefusals } from '$lib/data/books/serviceCosts/serviceCostRules';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { getOrganisations } from '$lib/server/organisations/getOrganisations';

/** The name of a company the reader reaches, or a refusal naming the field when they reach none with that id. */
export async function reachedCompanyName(supabase: SupabaseClient, organisationId: string): Promise<string> {
	const organisations = await getOrganisations(supabase);
	const company = organisations.find((organisation) => organisation.id === organisationId);
	if (company === undefined) throw new BooksRefusal(serviceCostRefusals.payerNotReached);
	return company.name;
}
