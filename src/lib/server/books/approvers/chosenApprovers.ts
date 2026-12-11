import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { unchosenApprover, type ApproverRole, type ChoosableRecordKind } from '$lib/data/books/approvers/recordApprovers';

export const recordApproverTable = 'books_record_approvers';

type ChoiceRow = { record_kind: ChoosableRecordKind; approver_role: ApproverRole };

export type ChosenApprovers = Record<ChoosableRecordKind, ApproverRole>;

/** The role in force for each choosable kind: its latest choice, or nobody where none was made; nobody before 0338 has run. */
export async function readChosenApprovers(supabase: SupabaseClient, organisationId: string): Promise<ChosenApprovers> {
	const chosen: ChosenApprovers = { invoice: unchosenApprover, bill: unchosenApprover };
	const { data, error } = await supabase
		.from(recordApproverTable)
		.select('record_kind, approver_role')
		.eq('organisation_id', organisationId)
		.order('set_at', { ascending: true });
	if (isSchemaNotYetMigrated(error)) return chosen;
	if (error) throw error;
	(data as ChoiceRow[]).forEach((row) => (chosen[row.record_kind] = row.approver_role));
	return chosen;
}

/** Keeps a new choice of who approves a kind of record as the latest; earlier choices stay as the history. */
export async function chooseApprover(
	supabase: SupabaseClient,
	choice: { organisationId: string; kind: ChoosableRecordKind; role: ApproverRole; setBy: string }
): Promise<void> {
	const row = { organisation_id: choice.organisationId, record_kind: choice.kind, approver_role: choice.role, set_by: choice.setBy };
	const { error } = await supabase.from(recordApproverTable).insert(row);
	if (error) throw error;
}
