import type { SupabaseClient } from '@supabase/supabase-js';
import type { BilledBy } from '$lib/server/organisations/organisationRecord';
import { customerColumns, customersTable, fromCustomerRow, type Customer, type CustomerRow } from './customerRecord';

/** The organisation whose books bill another: the one it names as billed by. */
export type BillerBooks = { id: string; name: string };

/**
 * The books of the organisation that bills this one, or null when nobody bills it or its biller is not on the site.
 * Read with the service key, so call it only once the caller has been let in as staff.
 */
export async function findBillerBooks(service: SupabaseClient, billed: BilledBy): Promise<BillerBooks | null> {
	const billerId = billed.billedByOrganisationId;
	if (billerId === null) return null;
	const { data, error } = await service.from('organisations').select('id, name').eq('id', billerId).maybeSingle();
	if (error !== null) throw error;
	return data as BillerBooks | null;
}

/** The customer in the biller's books that stands for the organisation, or null when none does yet. */
export async function findBilledCustomer(service: SupabaseClient, books: BillerBooks, organisationId: string): Promise<Customer | null> {
	const { data, error } = await service
		.from(customersTable)
		.select(customerColumns)
		.eq('organisation_id', books.id)
		.eq('billed_organisation_id', organisationId)
		.maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return fromCustomerRow(data as unknown as CustomerRow);
}
