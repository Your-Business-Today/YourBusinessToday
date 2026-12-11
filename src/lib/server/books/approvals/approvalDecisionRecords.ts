import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { ApproverRole } from '$lib/data/books/approvers/recordApprovers';
import type { ApprovableRecordKind, ApprovalDecision, ApprovalDecisionRecord } from '$lib/data/books/approvals/approvalDecisions';

export const approvalDecisionsTable = 'books_approval_decisions';

type DecisionRow = {
	record_id: string;
	decision: ApprovalDecision;
	reason: string;
	approver_role: ApproverRole;
	draft_fingerprint: string;
	decided_by_name: string;
	decided_at: string;
};

const decisionColumns = 'record_id, decision, reason, approver_role, draft_fingerprint, decided_by_name, decided_at';

/** Which records of a kind, in one organisation, to read the latest decisions of. */
export type DecisionsWanted = { organisationId: string; kind: ApprovableRecordKind; recordIds: string[] };

/** A decision to keep on one record, with who made it. */
export type DecisionToKeep = DecisionsWanted & { decision: ApprovalDecision; reason: string; role: ApproverRole; fingerprint: string; decidedBy: string; decidedByName: string };

function fromDecisionRow(row: DecisionRow): ApprovalDecisionRecord {
	return {
		decision: row.decision,
		reason: row.reason,
		approverRole: row.approver_role,
		draftFingerprint: row.draft_fingerprint,
		decidedByName: row.decided_by_name,
		decidedAt: row.decided_at
	};
}

/** The latest decision on each record asked about, by its id; none before 0339 has run. */
export async function readLatestDecisions(supabase: SupabaseClient, wanted: DecisionsWanted): Promise<Map<string, ApprovalDecisionRecord>> {
	const latest = new Map<string, ApprovalDecisionRecord>();
	const { recordIds } = wanted;
	if (recordIds.length === 0) return latest;
	const query = supabase.from(approvalDecisionsTable).select(decisionColumns).eq('organisation_id', wanted.organisationId);
	const { data, error } = await query.eq('record_kind', wanted.kind).in('record_id', recordIds).order('decided_at');
	if (isSchemaNotYetMigrated(error)) return latest;
	if (error) throw error;
	(data as DecisionRow[]).forEach((row) => latest.set(row.record_id, fromDecisionRow(row)));
	return latest;
}

/** Keeps one decision on one record; the decisions before it stay as the history. */
export async function keepDecision(supabase: SupabaseClient, kept: DecisionToKeep): Promise<void> {
	const [recordId] = kept.recordIds;
	const row = {
		organisation_id: kept.organisationId,
		record_kind: kept.kind,
		record_id: recordId,
		decision: kept.decision,
		reason: kept.reason,
		approver_role: kept.role,
		draft_fingerprint: kept.fingerprint,
		decided_by: kept.decidedBy,
		decided_by_name: kept.decidedByName
	};
	const { error } = await supabase.from(approvalDecisionsTable).insert(row);
	if (error) throw error;
}
