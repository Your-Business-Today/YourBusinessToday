import { clauseRow, parseReview, reviewClauseTable, reviewColumns, reviewTable } from './reviewRecords';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { DocumentReview, ReviewBasis, ReviewFiled } from '$lib/projectDocuments/review/documentReview';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Every review kept on the document, the latest version first and the newest review of each version first. */
export async function readReviewsOn(supabase: SupabaseClient, documentId: string): Promise<DocumentReview[]> {
	const { data, error } = await supabase
		.from(reviewTable)
		.select(reviewColumns)
		.eq('document_id', documentId)
		.order('version_number', { ascending: false })
		.order('reviewed_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data ?? []).map(parseReview);
}

async function removeUnfinishedReview(supabase: SupabaseClient, reviewId: string): Promise<void> {
	const { error } = await supabase.from(reviewTable).delete().eq('id', reviewId);
	if (error !== null) throw error;
}

/** Keeps a review and its clauses together: when the clauses cannot be kept, the review is taken back off, so none stands half filed. */
export async function keepDocumentReview(supabase: SupabaseClient, filed: ReviewFiled, basis: ReviewBasis, accountId: string): Promise<string> {
	const basisColumns = { positions_used: basis.positionsUsed, reviewed_with: basis.reviewedWith };
	const row = { document_id: filed.documentId, version_number: filed.versionNumber, summary: filed.summary, reviewed_by: accountId, ...basisColumns };
	const { data, error } = await supabase.from(reviewTable).insert(row).select('id').single();
	if (error !== null) throw error;
	const reviewId = data.id as string;
	const clauses = filed.clauses.map((clause) => clauseRow(reviewId, clause));
	const { error: clauseError } = await supabase.from(reviewClauseTable).insert(clauses);
	if (clauseError === null) return reviewId;
	await removeUnfinishedReview(supabase, reviewId);
	throw clauseError;
}
