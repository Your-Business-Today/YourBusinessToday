import type { ClauseRating } from '$lib/data/documentReviewRules';

/** One clause as the review read it: which clause, the words that matter, its rating, what was found and what to ask for. */
export type ReviewedClause = {
	position: number;
	clauseReference: string;
	clauseText: string | null;
	rating: ClauseRating;
	finding: string;
	askFor: string | null;
};

/** One review of one version of a document, clause by clause. */
export type DocumentReview = {
	id: string;
	documentId: string;
	versionNumber: number;
	summary: string;
	reviewedBy: string | null;
	reviewedAt: string;
	positionsUsed: PositionUsed[] | null;
	reviewedWith: string | null;
	clauses: ReviewedClause[];
};

/** A position as it stood when a review was written against it. */
export type PositionUsed = { topic: string; stance: string; fallback: string | null };

/** A review as a Claude files it, before it is kept. */
export type ReviewFiled = { documentId: string; versionNumber: number; summary: string; clauses: ReviewedClause[] };

/** What a filed review was read against: the company's positions as they stood, and the steps followed. */
export type ReviewBasis = { positionsUsed: PositionUsed[]; reviewedWith: string };
