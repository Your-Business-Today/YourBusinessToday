import type { SupabaseClient } from '@supabase/supabase-js';
import { isOnOrganisation, type OrganisationVisitor } from '$lib/data/organisationAccess';
import { reviewRefusals, type BusinessProfileReview } from '$lib/data/businessProfiles/businessProfileReview';
import { validateBusinessProfileReview } from '$lib/data/businessProfiles/businessProfileReviewRules';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { readBusinessProfile } from './readBusinessProfiles';
import { reviewColumns, reviewsTable, toReview, type ReviewRow } from './profileReviewRecord';

/** Reviews a published profile, or changes the reviewer's review of it: the one command the business's page and the connector both run. */
export async function reviewBusinessProfile(
	supabase: SupabaseClient,
	reviewer: OrganisationVisitor,
	organisationId: string,
	given: Record<string, unknown>
): Promise<BusinessProfileReview | { refusal: string }> {
	const review = validateBusinessProfileReview(given);
	if (typeof review === 'string') return { refusal: review };
	const isReviewingOwnOrganisation = isOnOrganisation(reviewer.organisationMemberships, reviewer.accountId, organisationId);
	if (isReviewingOwnOrganisation) return { refusal: reviewRefusals.ownOrganisation };
	const profile = await readBusinessProfile(supabase, organisationId);
	if (profile === null || !profile.isPublished) return { refusal: reviewRefusals.notPublished };
	const [account] = await getAccountsById(supabase, [reviewer.accountId]);
	const row = { organisation_id: organisationId, reviewer_account_id: reviewer.accountId, reviewer_name: account.name, ...review, written_at: new Date().toISOString() };
	const { data, error } = await supabase.from(reviewsTable).upsert(row, { onConflict: 'organisation_id,reviewer_account_id' }).select(reviewColumns).single();
	if (error) throw error;
	return toReview(data as ReviewRow);
}
