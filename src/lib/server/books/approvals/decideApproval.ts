import type { SupabaseClient } from '@supabase/supabase-js';
import { approvalRefusals } from '$lib/data/books/approvals/approvalRefusals';
import type { ApprovableRecordKind, ApprovalDecision } from '$lib/data/books/approvals/approvalDecisions';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { validateRecordId } from '$lib/data/isUuid';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findBillingSchedule } from '$lib/server/books/billingSchedules';
import type { BillingSchedule } from '$lib/server/books/billingScheduleRecord';
import { findHeldInvoice, type HeldInvoice } from '$lib/server/books/heldInvoice';
import { keepDecision } from './approvalDecisionRecords';
import { invoiceFingerprintOf, scheduleFingerprintOf } from './approvalStandings';
import { passApproverGate, type DecisionAsked } from './approverGate';

async function keep(supabase: SupabaseClient, asked: DecisionAsked, kind: ApprovableRecordKind, record: { id: string; fingerprint: string }) {
	const decider = await passApproverGate(supabase, asked, 'invoice');
	const kept = { organisationId: asked.organisationId, kind, recordIds: [record.id], decision: asked.decision as ApprovalDecision, reason: asked.reason.trim() };
	await keepDecision(supabase, { ...kept, role: decider.role, fingerprint: record.fingerprint, decidedBy: asked.accountId, decidedByName: decider.name });
}

/** Approves a draft invoice as it stands, or sends it back with the reason, when the decider holds the approving role. */
export async function decideOnInvoice(supabase: SupabaseClient, asked: DecisionAsked): Promise<HeldInvoice> {
	const invoice = await findHeldInvoice(supabase, asked.organisationId, asked.recordId);
	const isDraft = invoice.status === InvoiceStatuses.draft;
	refuseWhen(isDraft ? null : approvalRefusals.notADraftInvoice);
	await keep(supabase, asked, 'invoice', { id: invoice.id, fingerprint: invoiceFingerprintOf(invoice) });
	return invoice;
}

/** Approves a billing schedule's lines as they stand, so the invoices it raises need no second approval, or sends it back. */
export async function decideOnSchedule(supabase: SupabaseClient, asked: DecisionAsked): Promise<BillingSchedule> {
	const scheduleId = String(asked.recordId ?? '');
	refuseWhen(validateRecordId('scheduleId', scheduleId));
	const schedule = await findBillingSchedule(supabase, asked.organisationId, scheduleId);
	if (schedule === null) throw new BooksRefusal(`No billing schedule ${scheduleId} is in this organisation's books; list_billing_schedules lists them.`);
	await keep(supabase, asked, 'billing_schedule', { id: schedule.id, fingerprint: scheduleFingerprintOf(schedule) });
	return schedule;
}
