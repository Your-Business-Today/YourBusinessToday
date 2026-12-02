import type { SupabaseClient } from '@supabase/supabase-js';
import { findBilledCustomer, findBillerBooks } from '$lib/server/books/billerBooks';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { noteServiceEnding } from './noteServiceEnding';

/** Works the organisation's confirmation out again, as a last date being saved does: a held one may now have its signed contract. */
export async function reworkServiceEnding(service: SupabaseClient, organisation: Organisation): Promise<void> {
	const books = await findBillerBooks(service, organisation);
	if (books === null) return;
	const customer = await findBilledCustomer(service, books, organisation.id);
	if (customer === null) return;
	await noteServiceEnding(service, books.id, customer.id);
}
