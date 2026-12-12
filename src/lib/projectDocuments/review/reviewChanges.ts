import type { ClauseRating } from '$lib/data/documentReviewRules';
import type { DocumentReview, ReviewedClause } from './documentReview';

/** How a clause's rating moved since the review of an earlier version: new to this review, or rated differently before. */
export type ClauseChange = { kind: 'new' } | { kind: 'rerated'; ratingBefore: ClauseRating };

export const clauseChangeKinds = { new: 'new', rerated: 'rerated' } as const;

const referenceKey = (clause: ReviewedClause) => clause.clauseReference.trim().toLowerCase();

/** The latest review of a version before this one, which this review's changes are read against; null when there is none. */
export function reviewBefore(review: DocumentReview, reviews: DocumentReview[]): DocumentReview | null {
	const earlier = reviews.filter((other) => other.versionNumber < review.versionNumber);
	return earlier[0] ?? null;
}

/** Each clause whose rating is new or moved since the earlier review, by its position; an unchanged clause has none. */
export function clauseChangesSince(review: DocumentReview, earlier: DocumentReview | null): Map<number, ClauseChange> {
	const changes = new Map<number, ClauseChange>();
	if (earlier === null) return changes;
	const ratingsBefore = new Map(earlier.clauses.map((clause) => [referenceKey(clause), clause.rating]));
	for (const clause of review.clauses) {
		const ratingBefore = ratingsBefore.get(referenceKey(clause));
		if (ratingBefore === undefined) changes.set(clause.position, { kind: clauseChangeKinds.new });
		if (ratingBefore !== undefined && ratingBefore !== clause.rating) changes.set(clause.position, { kind: clauseChangeKinds.rerated, ratingBefore });
	}
	return changes;
}
