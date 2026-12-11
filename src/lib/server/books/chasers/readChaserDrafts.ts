import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChaserDraft, ListedChaserDraft } from '$lib/data/books/chasers/chaserDraft';
import { findInvoicePrefix } from '$lib/server/books/chases/invoicePrefix';
import { findCustomers } from '$lib/server/books/customers';
import { findChaserDrafts } from './chaserRecords';

/** One customer's chasers waiting to send, latest first. */
export async function findChasersFor(supabase: SupabaseClient, organisationId: string, customerId: string): Promise<ChaserDraft[]> {
	const invoicePrefix = await findInvoicePrefix(supabase, organisationId);
	return findChaserDrafts(supabase, organisationId, { draftId: null, customerId, invoicePrefix });
}

/** Every chaser waiting to send, latest first, each with its customer's name. */
export async function findChasersWaiting(supabase: SupabaseClient, organisationId: string): Promise<ListedChaserDraft[]> {
	const invoicePrefix = await findInvoicePrefix(supabase, organisationId);
	const [drafts, customers] = await Promise.all([findChaserDrafts(supabase, organisationId, { draftId: null, customerId: null, invoicePrefix }), findCustomers(supabase, organisationId)]);
	const names = new Map(customers.map((customer) => [customer.id, customer.name]));
	return drafts.map((draft) => ({ ...draft, customerName: names.get(draft.customerId) ?? 'Unnamed customer' }));
}
