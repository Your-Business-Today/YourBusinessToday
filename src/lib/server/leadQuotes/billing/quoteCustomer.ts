import type { SupabaseClient } from '@supabase/supabase-js';
import { customerDetailColumns, validateNewCustomer, type CustomerDetail } from '$lib/data/books/customerRules';
import type { SignerNamed } from '$lib/projectDocuments/signing/documentSigning';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { customersTable } from '$lib/server/books/customerRecord';
import type { Client } from '$lib/server/clients/clientRecord';

async function findCustomerOfClient(supabase: SupabaseClient, organisationId: string, clientId: string): Promise<string | null> {
	const { data, error } = await supabase
		.from(customersTable)
		.select('id')
		.eq('organisation_id', organisationId)
		.eq('client_id', clientId)
		.order('is_archived')
		.limit(1)
		.maybeSingle();
	if (error !== null) throw error;
	return data === null ? null : (data.id as string);
}

function customerRowOf(organisationId: string, client: Client, accepter: SignerNamed): Record<string, unknown> {
	const given = { name: client.name, contactName: accepter.name, email: accepter.email, address: client.address };
	const details = validateNewCustomer(given);
	if (typeof details === 'string') throw new BooksRefusal(details);
	const detailRow = Object.fromEntries(Object.entries(details).map(([detail, value]) => [customerDetailColumns[detail as CustomerDetail], value]));
	return { organisation_id: organisationId, client_id: client.id, ...detailRow };
}

/**
 * The Books customer that stands for a company on the organisation's own register: the one already linked to it, or
 * one added from the register record, with the person who accepted the quote as its contact.
 */
export async function findOrAddQuoteCustomer(supabase: SupabaseClient, organisationId: string, client: Client, accepter: SignerNamed): Promise<string> {
	const held = await findCustomerOfClient(supabase, organisationId, client.id);
	if (held !== null) return held;
	const { data, error } = await supabase.from(customersTable).insert(customerRowOf(organisationId, client, accepter)).select('id').single();
	if (error !== null) throw error;
	return (data as { id: string }).id;
}
