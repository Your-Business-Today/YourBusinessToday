import type { SupabaseClient } from '@supabase/supabase-js';
import { quoteInvoicingTable, quoteScheduleTable } from './quoteInvoicingRecords';

const uniqueViolation = '23505';

/** Who raises which version's billing, in whose books. */
export type InvoicingClaim = { leadQuoteId: string; organisationId: string; raisedBy: string | null };

/**
 * Claims the version before anything is raised from it, so two presses, or a press and the signer's acceptance, never
 * raise its billing twice. Gives the claim's id, or null when the version was claimed already.
 */
export async function claimQuoteInvoicing(supabase: SupabaseClient, claim: InvoicingClaim): Promise<string | null> {
	const { leadQuoteId, organisationId, raisedBy } = claim;
	const row = { lead_quote_id: leadQuoteId, organisation_id: organisationId, raised_by: raisedBy };
	const { data, error } = await supabase.from(quoteInvoicingTable).insert(row).select('id').single();
	const claimed = data as { id: string } | null;
	if (error === null && claimed !== null) return claimed.id;
	const isClaimedAlready = error !== null && error.code === uniqueViolation;
	if (isClaimedAlready) return null;
	throw error;
}

/** Keeps the customer billed and the invoice drafted on the claim. */
export async function recordInvoicingInvoice(supabase: SupabaseClient, invoicingId: string, raised: { customerId: string; invoiceId: string | null }): Promise<void> {
	const { error } = await supabase.from(quoteInvoicingTable).update({ customer_id: raised.customerId, invoice_id: raised.invoiceId }).eq('id', invoicingId);
	if (error !== null) throw error;
}

/** Keeps a billing schedule the version set up. */
export async function recordInvoicingSchedule(supabase: SupabaseClient, invoicingId: string, scheduleId: string): Promise<void> {
	const { error } = await supabase.from(quoteScheduleTable).insert({ invoicing_id: invoicingId, billing_schedule_id: scheduleId });
	if (error !== null) throw error;
}

/** Gives up a claim nothing was raised under, so the version can be raised again once what stopped it is put right. */
export async function releaseQuoteInvoicing(supabase: SupabaseClient, invoicingId: string): Promise<void> {
	const { error } = await supabase.from(quoteInvoicingTable).delete().eq('id', invoicingId);
	if (error !== null) throw error;
}
