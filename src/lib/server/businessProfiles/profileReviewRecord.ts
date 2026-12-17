import type { BusinessProfileReview } from '$lib/data/businessProfiles/businessProfileReview';

export const reviewsTable = 'business_profile_reviews';
export const reviewColumns = 'id, organisation_id, reviewer_account_id, reviewer_name, rating, words, written_at';

export type ReviewRow = {
	id: string;
	organisation_id: string;
	reviewer_account_id: string;
	reviewer_name: string;
	rating: number;
	words: string;
	written_at: string;
};

export function toReview(row: ReviewRow): BusinessProfileReview {
	return {
		id: row.id,
		organisationId: row.organisation_id,
		reviewerAccountId: row.reviewer_account_id,
		reviewerName: row.reviewer_name,
		rating: row.rating,
		words: row.words,
		writtenAt: row.written_at
	};
}
