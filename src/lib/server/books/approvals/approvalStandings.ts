import type { SupabaseClient } from '@supabase/supabase-js';
import { approvalStandingOf, type ApprovalStanding } from '$lib/data/books/approvals/approvalStanding';
import type { ApprovableRecordKind, ApprovalDecisionRecord } from '$lib/data/books/approvals/approvalDecisions';
import { readChosenApprovers } from '$lib/server/books/approvers/chosenApprovers';
import type { BillingSchedule } from '$lib/server/books/billingScheduleRecord';
import type { InvoiceInFull } from '$lib/server/books/invoices';
import { readLatestDecisions } from './approvalDecisionRecords';
import { draftFingerprintOf } from './draftFingerprint';
import { findScheduleOfInvoice } from './scheduleOfInvoice';

const noDates: string[] = [];

export const invoiceFingerprintOf = (invoice: InvoiceInFull) =>
	draftFingerprintOf({ customerId: invoice.customerId, dates: [invoice.issueDate, invoice.dueDate], lines: invoice.lines });

export const scheduleFingerprintOf = (schedule: BillingSchedule) =>
	draftFingerprintOf({ customerId: schedule.customerId, dates: noDates, lines: schedule.lines });

async function latestOn(supabase: SupabaseClient, organisationId: string, kind: ApprovableRecordKind, recordId: string) {
	const latest = await readLatestDecisions(supabase, { organisationId, kind, recordIds: [recordId] });
	return latest.get(recordId) ?? null;
}

/** What the invoice bills, without its dates, as its schedule's approval was given on it. */
const billedFingerprintOf = (invoice: InvoiceInFull) => draftFingerprintOf({ customerId: invoice.customerId, dates: noDates, lines: invoice.lines });

/** The schedule's latest decision when it approved exactly what this invoice bills, or none. */
async function standingScheduleApproval(supabase: SupabaseClient, organisationId: string, invoice: InvoiceInFull): Promise<ApprovalDecisionRecord | null> {
	const scheduleId = await findScheduleOfInvoice(supabase, organisationId, invoice.id);
	if (scheduleId === null) return null;
	const approval = await latestOn(supabase, organisationId, 'billing_schedule', scheduleId);
	const isOfWhatItBills = approval?.draftFingerprint === billedFingerprintOf(invoice);
	return isOfWhatItBills ? approval : null;
}

/** Where a draft invoice stands with its approval: its own decision, or its schedule's, under the role in force. */
export async function readInvoiceStanding(supabase: SupabaseClient, organisationId: string, invoice: InvoiceInFull): Promise<ApprovalStanding> {
	const [chosen, latest, scheduleApproval] = await Promise.all([
		readChosenApprovers(supabase, organisationId),
		latestOn(supabase, organisationId, 'invoice', invoice.id),
		standingScheduleApproval(supabase, organisationId, invoice)
	]);
	return approvalStandingOf({ role: chosen.invoice, latest, fingerprint: invoiceFingerprintOf(invoice), scheduleApproval });
}

/** Where a billing schedule stands with its approval, under the role that approves invoices. */
export async function readScheduleStanding(supabase: SupabaseClient, organisationId: string, schedule: BillingSchedule): Promise<ApprovalStanding> {
	const [chosen, latest] = await Promise.all([
		readChosenApprovers(supabase, organisationId),
		latestOn(supabase, organisationId, 'billing_schedule', schedule.id)
	]);
	return approvalStandingOf({ role: chosen.invoice, latest, fingerprint: scheduleFingerprintOf(schedule), scheduleApproval: null });
}
