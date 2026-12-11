import type { ApprovalStanding } from '$lib/data/books/approvals/approvalStanding';
import type { AwaitingApproval } from '$lib/data/books/approvals/awaitingApproval';
import type { InvoiceApprovalOnPage } from '$lib/data/books/approvals/invoiceApprovalOnPage';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { requireUser } from '$lib/server/auth/requireUser';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { findInvoiceInFull } from '$lib/server/books/invoices';
import { readInvoiceStanding } from './approvalStandings';
import { canApproveAt } from './approverSeat';
import { readAwaitingApproval } from './awaitingApproval';


/** The books' own pages have let the person in already, so the service client may read the schedules, which only the server reads. */
const afterAccessCheck = () => supabaseServiceClient();

async function draftStanding(organisationId: string, invoiceId: string): Promise<ApprovalStanding | null> {
	const supabase = afterAccessCheck();
	const invoice = await findInvoiceInFull(supabase, organisationId, invoiceId);
	if (invoice === null || invoice.status !== InvoiceStatuses.draft) return null;
	return readInvoiceStanding(supabase, organisationId, invoice);
}

export async function readInvoiceApprovalOnPage(locals: App.Locals, organisationId: string, invoiceId: string): Promise<InvoiceApprovalOnPage> {
	const user = await requireUser(locals);
	const [standing, canApprove] = await Promise.all([
		draftStanding(organisationId, invoiceId),
		canApproveAt(afterAccessCheck(), organisationId, user.id)
	]);
	return { standing, canApprove };
}

/** What waits on the organisation's approver, and whether the person looking is one. */
export async function readAwaitingOnPage(locals: App.Locals, organisationId: string): Promise<{ awaiting: AwaitingApproval; canApprove: boolean }> {
	const user = await requireUser(locals);
	const [awaiting, canApprove] = await Promise.all([
		readAwaitingApproval(afterAccessCheck(), organisationId),
		canApproveAt(afterAccessCheck(), organisationId, user.id)
	]);
	return { awaiting, canApprove };
}
