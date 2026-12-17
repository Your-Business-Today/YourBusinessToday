import type { SupabaseClient } from '@supabase/supabase-js';
import type { RecommendedBusiness } from '$lib/data/businessProfiles/businessProfile';
import { businessProfileRefusals } from '$lib/data/businessProfiles/businessProfileRefusals';
import { recommendBusinesses } from '$lib/data/businessProfiles/businessProfileMatch';
import { lookupPlace, type NamedPlace } from '$lib/server/postcodes/lookupPlace';
import { readPublishedBusinessProfiles } from './readBusinessProfiles';
import { readReviewSummaries } from './readProfileReviews';

/** What was asked for: a skill, and the town or postcode the work is in. */
export type BusinessSearch = { skill: string; place: string };

export type BusinessesFound = { place: NamedPlace; recommended: RecommendedBusiness[] };

/** The published businesses offering the skill that travel to the place, nearest first, or why the search cannot run. */
export async function findBusinessProfiles(supabase: SupabaseClient, search: BusinessSearch): Promise<BusinessesFound | { refusal: string }> {
	if (search.skill === '') return { refusal: businessProfileRefusals.skillMissing };
	if (search.place === '') return { refusal: businessProfileRefusals.placeMissing };
	const place = await lookupPlace(search.place);
	if (place === null) return { refusal: businessProfileRefusals.placeNotFound };
	const profiles = await readPublishedBusinessProfiles(supabase);
	const reviews = await readReviewSummaries(supabase, profiles.map(({ organisationId }) => organisationId));
	return { place, recommended: recommendBusinesses(profiles, search.skill, place, reviews) };
}
