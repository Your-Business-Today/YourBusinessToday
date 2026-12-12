import { describe, expect, it } from 'vitest';
import { reviewBasisWords } from './reviewBasisWords';
import type { DocumentReview } from './documentReview';

const review: DocumentReview = {
	id: 'review',
	documentId: 'document',
	versionNumber: 1,
	summary: 'Fine.',
	reviewedBy: null,
	reviewedAt: '2026-12-12T10:00:00Z',
	positionsUsed: null,
	reviewedWith: null,
	clauses: []
};
const liability = { topic: 'Liability', stance: 'Capped.', fallback: null };

describe('reviewBasisWords', () => {
	it('says nothing for a review filed before positions were kept', () => {
		expect(reviewBasisWords(review)).toBeNull();
	});

	it('names the positions and the steps', () => {
		const basis = { ...review, positionsUsed: [liability], reviewedWith: 'Contract review steps' };
		expect(reviewBasisWords(basis)).toBe('Read against 1 position · Contract review steps');
	});
});
