import { describe, expect, it } from 'vitest';
import { documentReviewLimits as limits } from '$lib/data/documentReviewRules';
import { clausesRefusal, summaryRefusal, validateReviewFiled } from './validateReviewFiled';

const clause = { clauseReference: '4. Liability', rating: 'negotiate', finding: 'Unlimited.', askFor: 'A cap at the fees paid.' };

describe('a review as filed, checked against its columns', () => {
	it('keeps the clauses in the order given, numbered from one, leaving out what was not said', () => {
		const filed = validateReviewFiled({ summary: ' Sign once capped. ', clauses: [clause] }, 'document', 2);
		expect(filed).toEqual({
			documentId: 'document',
			versionNumber: 2,
			summary: 'Sign once capped.',
			clauses: [{ position: 1, clauseReference: '4. Liability', clauseText: null, rating: 'negotiate', finding: 'Unlimited.', askFor: 'A cap at the fees paid.' }]
		});
	});

	it('refuses a missing summary, no clauses, an unknown rating or too long a finding', () => {
		expect(validateReviewFiled({ clauses: [clause] }, 'document', 1)).toBe(summaryRefusal);
		expect(validateReviewFiled({ summary: 'S', clauses: [] }, 'document', 1)).toBe(clausesRefusal);
		expect(validateReviewFiled({ summary: 'S', clauses: [{ ...clause, rating: 'fine' }] }, 'document', 1)).toBe(clausesRefusal);
		expect(validateReviewFiled({ summary: 'S', clauses: [{ ...clause, finding: 'x'.repeat(limits.longestFinding + 1) }] }, 'document', 1)).toBe(clausesRefusal);
	});
});
