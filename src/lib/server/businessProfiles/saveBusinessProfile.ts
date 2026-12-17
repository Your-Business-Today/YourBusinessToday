import type { SupabaseClient } from '@supabase/supabase-js';
import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
import { businessProfileRefusals } from '$lib/data/businessProfiles/businessProfileRefusals';
import { validateBusinessProfile } from '$lib/data/businessProfiles/businessProfileRules';
import { lookupPlace } from '$lib/server/postcodes/lookupPlace';
import { businessProfileColumns, businessProfileRowOf, businessProfilesTable, toBusinessProfile, type BusinessProfileRow } from './businessProfileRecord';

/** Who saves which organisation's profile; the gate that they manage it is the caller's. */
export type ProfileSaver = { organisationId: string; accountId: string };

/** Saves the organisation's profile, the one command the Profile page and the connector both run. Publishing is kept as it was. */
export async function saveBusinessProfile(
	supabase: SupabaseClient,
	saver: ProfileSaver,
	given: Record<string, unknown>
): Promise<BusinessProfile | { refusal: string }> {
	const profile = validateBusinessProfile(given);
	if (typeof profile === 'string') return { refusal: profile };
	const place = await lookupPlace(profile.areaServed);
	if (place === null) return { refusal: businessProfileRefusals.areaServedNotFound };
	const row = businessProfileRowOf(saver.organisationId, profile, place, saver.accountId);
	const { data, error } = await supabase.from(businessProfilesTable).upsert(row, { onConflict: 'organisation_id' }).select(businessProfileColumns).single();
	if (error) throw error;
	return toBusinessProfile(data as unknown as BusinessProfileRow);
}
