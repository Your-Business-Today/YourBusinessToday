import type { SupabaseClient } from '@supabase/supabase-js';
import type { InvoiceForRedate } from '$lib/data/books/invoiceRedateRules';
import { findHeldInvoice, type HeldInvoice } from './heldInvoice';
import { findSentInvoiceIds } from './invoiceSendings';

/** An invoice held to be given a new date, knowing whether its email ever went to the customer. */
export type RedatableInvoice = HeldInvoice & InvoiceForRedate;

/**
 * The organisation's invoice with that id and whether it has been emailed, by the same rule that marks an issued
 * invoice "never emailed" in the connector's lists: an invoice is emailed once one of its sendings went.
 */
export async function findRedatableInvoice(supabase: SupabaseClient, organisationId: string, invoiceId: unknown): Promise<RedatableInvoice> {
	const [invoice, sentInvoiceIds] = await Promise.all([
		findHeldInvoice(supabase, organisationId, invoiceId),
		findSentInvoiceIds(supabase, organisationId)
	]);
	return { ...invoice, hasBeenEmailed: sentInvoiceIds.has(invoice.id) };
}
