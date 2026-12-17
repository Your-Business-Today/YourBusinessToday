import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
import type { BusinessProfileReview } from '$lib/data/businessProfiles/businessProfileReview';
import { describeReviewSummary, summariseRatings } from '$lib/data/businessProfiles/reviewSummary';
import { describeBusinessProfile } from './describeBusinessProfiles';

/** One review in a line: the stars, who wrote it and when, and what they said. */
export function describeReview(review: BusinessProfileReview): string {
	return `- ${review.rating} stars from ${review.reviewerName}, ${review.writtenAt}: ${review.words}`;
}

/** A profile in full with its reviews, newest first, under how they add up. */
export function describeProfileWithReviews(profile: BusinessProfile, reviews: BusinessProfileReview[]): string {
	const summary = describeReviewSummary(summariseRatings(reviews.map(({ rating }) => rating)));
	return [describeBusinessProfile(profile), `Reviews: ${summary}`, ...reviews.map(describeReview)].join('\n');
}
