import { describe, expect, it } from 'vitest';
import { reviewRefusals } from './businessProfileReview';
import { validateBusinessProfileReview } from './businessProfileReviewRules';
import { describeReviewSummary, summariseRatings } from './reviewSummary';

describe('a review is checked against its columns, never repaired', () => {
	it('keeps stars and words that fit, from the connector or the page', () => {
		expect(validateBusinessProfileReview({ rating: 5, words: ' Tidy work. ' })).toEqual({ rating: 5, words: 'Tidy work.' });
		expect(validateBusinessProfileReview({ rating: '4', words: 'On time.' })).toEqual({ rating: 4, words: 'On time.' });
	});

	it.each([
		['no rating', { words: 'Good' }, reviewRefusals.ratingOutOfRange],
		['no stars', { rating: 0, words: 'Good' }, reviewRefusals.ratingOutOfRange],
		['six stars', { rating: 6, words: 'Good' }, reviewRefusals.ratingOutOfRange],
		['half a star', { rating: 4.5, words: 'Good' }, reviewRefusals.ratingOutOfRange],
		['no words', { rating: 4, words: '  ' }, reviewRefusals.wordsMissing],
		['words too long', { rating: 4, words: 'a'.repeat(2001) }, reviewRefusals.wordsTooLong]
	])('refuses %s', (_case, given, refusal) => {
		expect(validateBusinessProfileReview(given)).toBe(refusal);
	});
});

describe('how the reviews add up', () => {
	it('averages to one place and says how many', () => {
		expect(describeReviewSummary(summariseRatings([5, 4, 4]))).toBe('4.3 stars from 3 reviews');
		expect(describeReviewSummary(summariseRatings([5]))).toBe('5 stars from 1 review');
		expect(describeReviewSummary(summariseRatings([]))).toBe('No reviews yet');
	});
});
