import { readRecordApprovers } from '$lib/server/books/approvers/readRecordApprovers';
import { approverPresses } from '$lib/server/books/presses/approverPresses';
import { pressing } from '$lib/server/books/presses/booksPress';
import { approvalPresses } from '$lib/server/books/presses/approvalPresses';
import { readAwaitingOnPage } from '$lib/server/books/approvals/approvalOnPage';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	const [approvers, waiting] = await Promise.all([
		readRecordApprovers(locals.supabase, booksOrganisation.id),
		readAwaitingOnPage(locals, booksOrganisation.id)
	]);
	return { approvers, ...waiting };
};

export const actions = {
	setApprover: pressing(approverPresses.setApprover),
	approveInvoice: pressing(approvalPresses.approveInvoice),
	sendInvoiceBack: pressing(approvalPresses.sendInvoiceBack),
	approveSchedule: pressing(approvalPresses.approveSchedule),
	sendScheduleBack: pressing(approvalPresses.sendScheduleBack)
} satisfies Actions;
