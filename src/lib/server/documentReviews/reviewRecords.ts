import type { ClauseRating } from '$lib/data/documentReviewRules';
import type { DocumentReview, PositionUsed, ReviewedClause } from '$lib/projectDocuments/review/documentReview';

export const reviewTable = 'document_reviews';
export const reviewClauseTable = 'document_review_clauses';

const clauseColumns = 'position, clause_reference, clause_text, rating, finding, ask_for';

export const reviewColumns = `id, document_id, version_number, summary, reviewed_by, reviewed_at, positions_used, reviewed_with, document_review_clauses (${clauseColumns})`;

const textOrNull = (value: unknown) => (value as string | null) ?? null;

function parseClause(row: Record<string, unknown>): ReviewedClause {
	return {
		position: row.position as number,
		clauseReference: row.clause_reference as string,
		clauseText: textOrNull(row.clause_text),
		rating: row.rating as ClauseRating,
		finding: row.finding as string,
		askFor: textOrNull(row.ask_for)
	};
}

function clausesInOrder(rows: unknown): ReviewedClause[] {
	const clauses = ((rows as Record<string, unknown>[] | null) ?? []).map(parseClause);
	return clauses.sort((first, second) => first.position - second.position);
}

export function parseReview(row: Record<string, unknown>): DocumentReview {
	return {
		id: row.id as string,
		documentId: row.document_id as string,
		versionNumber: row.version_number as number,
		summary: row.summary as string,
		reviewedBy: textOrNull(row.reviewed_by),
		reviewedAt: row.reviewed_at as string,
		positionsUsed: (row.positions_used as PositionUsed[] | null) ?? null,
		reviewedWith: textOrNull(row.reviewed_with),
		clauses: clausesInOrder(row.document_review_clauses)
	};
}

export function clauseRow(reviewId: string, clause: ReviewedClause): Record<string, unknown> {
	return {
		review_id: reviewId,
		position: clause.position,
		clause_reference: clause.clauseReference,
		clause_text: clause.clauseText,
		rating: clause.rating,
		finding: clause.finding,
		ask_for: clause.askFor
	};
}
