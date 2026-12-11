import type { SupabaseClient } from '@supabase/supabase-js';
import { describeApprovalStanding } from '$lib/data/books/approvals/describeApprovalStanding';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { readInvoiceStanding } from '$lib/server/books/approvals/approvalStandings';
import type { InvoiceInFull } from '$lib/server/books/invoices';

/** A draft's approval as a line of its own; an issued, paid or void invoice has none to show. */
export async function approvalLinesOf(supabase: SupabaseClient, organisationId: string, invoice: InvoiceInFull): Promise<string[]> {
	if (invoice.status !== InvoiceStatuses.draft) return [];
	const standing = await readInvoiceStanding(supabase, organisationId, invoice);
	return [`Approval: ${describeApprovalStanding(standing)}`];
}
