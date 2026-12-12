import { describe, expect, it } from 'vitest';
import { clauseChangesSince, reviewBefore } from './reviewChanges';
import type { ClauseRating } from '$lib/data/documentReviewRules';
import type { DocumentReview } from './documentReview';

function review(versionNumber: number, ratings: Record<string, ClauseRating>): DocumentReview {
	const clauses = Object.entries(ratings).map(([clauseReference, rating], index) => ({
		position: index + 1,
		clauseReference,
		clauseText: null,
		rating,
		finding: 'Read.',
		askFor: null
	}));
	return { id: `v${versionNumber}`, documentId: 'document', versionNumber, summary: 'Summary', reviewedBy: null, reviewedAt: '2026-12-12T10:00:00Z', positionsUsed: null, reviewedWith: null, clauses };
}

describe('what changed since the review of an earlier version', () => {
	const first = review(1, { '4. Liability': 'unacceptable', '7. Term': 'acceptable' });
	const second = review(2, { '4. liability': 'negotiate', '7. Term': 'acceptable', '9. Data': 'negotiate' });

	it('reads a review against the latest review of an earlier version, and the first against none', () => {
		expect(reviewBefore(second, [second, first])).toBe(first);
		expect(reviewBefore(first, [second, first])).toBeNull();
	});

	it('names each clause rated differently or new, matching clauses by their reference whatever the case', () => {
		const changes = clauseChangesSince(second, first);
		expect(changes.get(1)).toEqual({ kind: 'rerated', ratingBefore: 'unacceptable' });
		expect(changes.has(2)).toBe(false);
		expect(changes.get(3)).toEqual({ kind: 'new' });
	});
});
