import type { SupabaseClient } from '@supabase/supabase-js';
import { isClearedToIssue } from '$lib/data/books/approvals/approvalStanding';
import { describeApprovalStanding } from '$lib/data/books/approvals/describeApprovalStanding';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import type { InvoiceInFull } from '$lib/server/books/invoices';
import { readInvoiceStanding } from './approvalStandings';

/** Refuses to issue a draft still awaiting its approval, saying who must approve it and any reason it was sent back. */
export async function refuseUnapprovedIssue(supabase: SupabaseClient, organisationId: string, invoice: InvoiceInFull): Promise<void> {
	const standing = await readInvoiceStanding(supabase, organisationId, invoice);
	refuseWhen(isClearedToIssue(standing) ? null : describeApprovalStanding(standing));
}
