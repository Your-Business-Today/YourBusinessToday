import type { SupabaseClient } from '@supabase/supabase-js';
import { approvalStates, type ApprovalStanding } from '$lib/data/books/approvals/approvalStanding';
import type { AwaitingApproval, AwaitingRecord } from '$lib/data/books/approvals/awaitingApproval';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { findBillingSchedules } from '$lib/server/books/billingSchedules';
import { findInvoiceInFull, findInvoiceSummaries } from '$lib/server/books/invoices';
import { customerNameOf, findInvoiceNamings, invoiceNumberAsPrinted } from '$lib/server/books/invoiceNamings';
import { findScheduleTitles } from '$lib/server/books/scheduledInvoices';
import { readInvoiceStanding, readScheduleStanding } from './approvalStandings';

const isAwaiting = ({ standing }: AwaitingRecord) => standing.state === approvalStates.awaiting;

type Named = { id: string; name: string };

async function standingsOf(named: Named[], standingOf: (id: string) => Promise<ApprovalStanding | null>): Promise<AwaitingRecord[]> {
	const read = await Promise.all(named.map(async ({ id, name }) => ({ id, name, standing: await standingOf(id) })));
	return read.filter((record): record is AwaitingRecord => record.standing !== null).filter(isAwaiting);
}

async function awaitingInvoices(supabase: SupabaseClient, organisationId: string): Promise<AwaitingRecord[]> {
	const [drafts, namings] = await Promise.all([
		findInvoiceSummaries(supabase, organisationId, { customerId: null, status: InvoiceStatuses.draft }),
		findInvoiceNamings(supabase, organisationId)
	]);
	const named = drafts.map((draft) => ({ id: draft.id, name: `${invoiceNumberAsPrinted(namings, draft.invoiceNumber)} to ${customerNameOf(namings, draft.customerId)}` }));
	return standingsOf(named, async (id) => {
		const invoice = await findInvoiceInFull(supabase, organisationId, id);
		return invoice === null ? null : readInvoiceStanding(supabase, organisationId, invoice);
	});
}

async function awaitingSchedules(supabase: SupabaseClient, organisationId: string): Promise<AwaitingRecord[]> {
	const [schedules, titles] = await Promise.all([findBillingSchedules(supabase, organisationId, { customerId: null }), findScheduleTitles(supabase, organisationId)]);
	const byId = new Map(schedules.map((schedule) => [schedule.id, schedule]));
	const named = schedules.map((schedule) => ({ id: schedule.id, name: titles.get(schedule.id) ?? schedule.id }));
	return standingsOf(named, async (id) => readScheduleStanding(supabase, organisationId, byId.get(id)!));
}

/** The organisation's draft invoices and billing schedules that wait on their approver, each with where it stands. */
export async function readAwaitingApproval(supabase: SupabaseClient, organisationId: string): Promise<AwaitingApproval> {
	const [invoices, schedules] = await Promise.all([awaitingInvoices(supabase, organisationId), awaitingSchedules(supabase, organisationId)]);
	return { invoices, schedules };
}
