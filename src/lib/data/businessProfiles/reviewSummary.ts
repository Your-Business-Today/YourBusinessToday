import type { ReviewSummary } from './businessProfileReview';

const tenths = 10;
export const noReviews: ReviewSummary = { averageRating: null, reviewCount: 0 };

/** The average of the ratings to one place, with how many there are. */
export function summariseRatings(ratings: number[]): ReviewSummary {
	if (ratings.length === 0) return noReviews;
	const total = ratings.reduce((sum, rating) => sum + rating, 0);
	const averageRating = Math.round((total / ratings.length) * tenths) / tenths;
	return { averageRating, reviewCount: ratings.length };
}

/** The summary in words, such as "4.5 stars from 2 reviews", or "No reviews yet". */
export function describeReviewSummary(summary: ReviewSummary): string {
	if (summary.averageRating === null) return 'No reviews yet';
	const reviewWord = summary.reviewCount === 1 ? 'review' : 'reviews';
	return `${summary.averageRating} stars from ${summary.reviewCount} ${reviewWord}`;
}
