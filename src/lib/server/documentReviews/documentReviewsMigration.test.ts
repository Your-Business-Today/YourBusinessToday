import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { documentReviewLimits as limits, everyClauseRating } from '$lib/data/documentReviewRules';

const migration = readFileSync('migrations/0355_document_reviews.sql', 'utf8');

describe('migration 0355, a review kept on a document', () => {
	it('holds the same limits as the review rules', () => {
		expect(migration).toContain(`check (rating in (${everyClauseRating.map((rating) => `'${rating}'`).join(', ')}))`);
		expect(migration).toContain(`char_length(summary) between 1 and ${limits.longestSummary}`);
		expect(migration).toContain(`position between 1 and ${limits.mostClauses}`);
		expect(migration).toContain(`char_length(clause_reference) between 1 and ${limits.longestClauseReference}`);
		expect(migration).toContain(`char_length(clause_text) between 1 and ${limits.longestClauseText}`);
		expect(migration).toContain(`char_length(finding) between 1 and ${limits.longestFinding}`);
		expect(migration).toContain(`char_length(ask_for) between 1 and ${limits.longestAskFor}`);
	});

	it('only adds, and offers no way to change a review once filed', () => {
		expect(migration).not.toMatch(/\balter table public\.(?!document_review)/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
		expect(migration).not.toMatch(/for update/);
	});
});
