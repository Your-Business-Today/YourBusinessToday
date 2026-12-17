import type { SupabaseClient } from '@supabase/supabase-js';
import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
import { businessProfileRefusals } from '$lib/data/businessProfiles/businessProfileRefusals';
import { validatePublishing } from '$lib/data/businessProfiles/businessProfilePublishing';
import { businessProfileColumns, businessProfilesTable, toBusinessProfile, type BusinessProfileRow } from './businessProfileRecord';

/** Publishes the organisation's profile or withdraws it, the one command the Profile page and the connector both run. */
export async function setBusinessProfilePublished(
	supabase: SupabaseClient,
	organisationId: string,
	isPublishedGiven: unknown
): Promise<BusinessProfile | { refusal: string }> {
	const isPublished = validatePublishing(isPublishedGiven);
	if (isPublished === null) return { refusal: businessProfileRefusals.isPublishedNotYesOrNo };
	const { data, error } = await supabase
		.from(businessProfilesTable)
		.update({ is_published: isPublished })
		.eq('organisation_id', organisationId)
		.select(businessProfileColumns)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return { refusal: businessProfileRefusals.noProfileYet };
	return toBusinessProfile(data as unknown as BusinessProfileRow);
}
