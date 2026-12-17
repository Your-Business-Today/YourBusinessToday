import type { SupabaseClient } from '@supabase/supabase-js';
import type { BusinessProfileReview, ReviewSummary } from '$lib/data/businessProfiles/businessProfileReview';
import { summariseRatings } from '$lib/data/businessProfiles/reviewSummary';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { reviewColumns, reviewsTable, toReview, type ReviewRow } from './profileReviewRecord';

type RatingRow = { organisation_id: string; rating: number };

function ratingsOf(rows: RatingRow[], organisationId: string): number[] {
	return rows.filter((row) => row.organisation_id === organisationId).map(({ rating }) => rating);
}

/** One profile's reviews, the newest first; none until the table exists. */
export async function readProfileReviews(supabase: SupabaseClient, organisationId: string): Promise<BusinessProfileReview[]> {
	const { data, error } = await supabase.from(reviewsTable).select(reviewColumns).eq('organisation_id', organisationId).order('written_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as ReviewRow[]).map(toReview);
}

/** How the reviews of each of the profiles add up, by organisation. */
export async function readReviewSummaries(supabase: SupabaseClient, organisationIds: string[]): Promise<Map<string, ReviewSummary>> {
	if (organisationIds.length === 0) return new Map();
	const { data, error } = await supabase.from(reviewsTable).select('organisation_id, rating').in('organisation_id', organisationIds);
	if (isSchemaNotYetMigrated(error)) return new Map();
	if (error) throw error;
	const rows = data as RatingRow[];
	const summaries = organisationIds.map((organisationId) => [organisationId, summariseRatings(ratingsOf(rows, organisationId))] as const);
	return new Map(summaries);
}
