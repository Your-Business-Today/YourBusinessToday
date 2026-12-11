import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { ApproverRole } from '$lib/data/books/approvers/recordApprovers';
import type { BillDecision, BillDecisionRecord } from '$lib/data/books/payables/billDecisions';

export const billDecisionsTable = 'books_bill_decisions';

type BillDecisionRow = {
	expense_id: string;
	decision: BillDecision;
	reason: string;
	approver_role: ApproverRole;
	bill_fingerprint: string;
	decided_by_name: string;
	decided_at: string;
};

const decisionColumns = 'expense_id, decision, reason, approver_role, bill_fingerprint, decided_by_name, decided_at';

/** A decision to keep on one bill, with who made it. */
export type BillDecisionToKeep = {
	organisationId: string;
	expenseId: string;
	decision: BillDecision;
	reason: string;
	role: ApproverRole;
	fingerprint: string;
	decidedBy: string;
	decidedByName: string;
};

function fromDecisionRow(row: BillDecisionRow): BillDecisionRecord {
	return {
		decision: row.decision,
		reason: row.reason,
		approverRole: row.approver_role,
		billFingerprint: row.bill_fingerprint,
		decidedByName: row.decided_by_name,
		decidedAt: row.decided_at
	};
}

/** The latest decision on each bill asked about, by its cost's id; none before 0342 has run. */
export async function readLatestBillDecisions(supabase: SupabaseClient, organisationId: string, expenseIds: string[]): Promise<Map<string, BillDecisionRecord>> {
	const latest = new Map<string, BillDecisionRecord>();
	if (expenseIds.length === 0) return latest;
	const query = supabase.from(billDecisionsTable).select(decisionColumns).eq('organisation_id', organisationId);
	const { data, error } = await query.in('expense_id', expenseIds).order('decided_at');
	if (isSchemaNotYetMigrated(error)) return latest;
	if (error) throw error;
	(data as BillDecisionRow[]).forEach((row) => latest.set(row.expense_id, fromDecisionRow(row)));
	return latest;
}

/** Keeps one decision on one bill; the decisions before it stay as the history. */
export async function keepBillDecision(supabase: SupabaseClient, kept: BillDecisionToKeep): Promise<void> {
	const row = {
		organisation_id: kept.organisationId,
		expense_id: kept.expenseId,
		decision: kept.decision,
		reason: kept.reason,
		approver_role: kept.role,
		bill_fingerprint: kept.fingerprint,
		decided_by: kept.decidedBy,
		decided_by_name: kept.decidedByName
	};
	const { error } = await supabase.from(billDecisionsTable).insert(row);
	if (error) throw error;
}
