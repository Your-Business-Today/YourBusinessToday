import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables, batchColumns, parseBatchRow } from './approachRecord';
import type { ApproachBatch, ApproachDraft } from '$lib/data/approaches/approach';

const uniqueViolation = '23505';

/** The batch still being drafted into, or null when every batch has been reviewed. */
async function readOpenBatch(supabase: SupabaseClient): Promise<ApproachBatch | null> {
	const { data, error } = await supabase.from(approachTables.batches).select(batchColumns).is('outcome', null).maybeSingle();
	if (error) throw error;
	return data === null ? null : parseBatchRow(data);
}

/** The open batch, opened now when there is none; two drafts opening one at once both land in the same batch. */
export async function openBatchId(supabase: SupabaseClient): Promise<string> {
	const open = await readOpenBatch(supabase);
	if (open !== null) return open.id;
	const { data, error } = await supabase.from(approachTables.batches).insert({}).select('id').single();
	const isOpenedByAnother = error?.code === uniqueViolation;
	if (isOpenedByAnother) return openBatchId(supabase);
	if (error) throw error;
	return data.id as string;
}

/** Keeps a drafted approach in the batch named; the database refuses a second approach to a firm not taken out. */
export async function insertApproach(supabase: SupabaseClient, batchId: string, draft: ApproachDraft, draftedBy: string): Promise<void> {
	const row = {
		batch_id: batchId,
		company_number: draft.companyNumber,
		to_email: draft.toEmail,
		subject: draft.subject,
		body: draft.body,
		paragraph_findings: draft.paragraphFindings,
		covered_company_numbers: draft.coveredCompanyNumbers,
		drafted_by: draftedBy
	};
	const { error } = await supabase.from(approachTables.approaches).insert(row);
	if (error) throw error;
}
