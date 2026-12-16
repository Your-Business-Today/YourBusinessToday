import type { SupabaseClient } from '@supabase/supabase-js';
import { isWaitingOnApprover } from '$lib/data/books/payables/billStanding';
import { briefPageAddress, briefPages } from '$lib/data/morningBrief/briefAddresses';
import { briefApprovalKinds, type BriefApproval } from '$lib/data/morningBrief/morningBrief';
import { readAwaitingApproval } from '$lib/server/books/approvals/awaitingApproval';
import { readPayables } from '$lib/server/books/payables/payables';
import { readLeaveWaiting } from '$lib/server/staff/leave/readLeaveWaiting';
import type { StaffKeeper } from '$lib/server/staff/staffRegisterView';

/** The draft invoices, billing schedules and bills that wait on their approver in the books. */
export async function readBooksApprovals(supabase: SupabaseClient, organisationId: string): Promise<BriefApproval[]> {
	const [awaiting, payables] = await Promise.all([readAwaitingApproval(supabase, organisationId), readPayables(supabase, organisationId)]);
	const approvalsPage = briefPageAddress(organisationId, briefPages.approvals);
	const payablesPage = briefPageAddress(organisationId, briefPages.payables);
	const invoices = awaiting.invoices.map(({ name }) => ({ kind: briefApprovalKinds.invoice, name, href: approvalsPage }));
	const schedules = awaiting.schedules.map(({ name }) => ({ kind: briefApprovalKinds.schedule, name, href: approvalsPage }));
	const bills = payables
		.filter((payable) => isWaitingOnApprover(payable.standing))
		.map(({ supplier, description }) => ({ kind: briefApprovalKinds.bill, name: `${supplier}: ${description}`, href: payablesPage }));
	return [...invoices, ...schedules, ...bills];
}

/** The holiday requests waiting on the reader, only those whose person's holiday they decide. */
export async function readHolidayApprovals(supabase: SupabaseClient, keeper: StaffKeeper): Promise<BriefApproval[]> {
	const waiting = await readLeaveWaiting(supabase, keeper);
	const staffPage = briefPageAddress(keeper.organisationId, briefPages.staff);
	return waiting.map(({ member, request }) => ({
		kind: briefApprovalKinds.holiday,
		name: `${member.fullName}, ${request.firstDay} to ${request.lastDay}`,
		href: staffPage
	}));
}
