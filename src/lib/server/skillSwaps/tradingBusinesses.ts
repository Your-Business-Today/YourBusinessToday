import type { SupabaseClient } from '@supabase/supabase-js';
import type { OrganisationVisitor } from '$lib/data/organisationAccess';
import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
import { swapsForOrganisation } from '$lib/data/skillSwaps/skillSwapSides';
import { readBusinessProfile, readPublishedBusinessProfiles } from '$lib/server/businessProfiles/readBusinessProfiles';

/** The business a person swaps skills for: one they manage, with a published profile; null when it is not. */
export async function tradingBusiness(supabase: SupabaseClient, visitor: OrganisationVisitor, organisationId: string): Promise<BusinessProfile | null> {
	if (!swapsForOrganisation(visitor, organisationId)) return null;
	const profile = await readBusinessProfile(supabase, organisationId);
	if (profile === null || !profile.isPublished) return null;
	return profile;
}

/** Every business a person manages that has a published profile, the ones they can post and offer for. */
export async function tradingBusinessesOf(supabase: SupabaseClient, visitor: OrganisationVisitor): Promise<BusinessProfile[]> {
	const managed = new Set(visitor.organisationMemberships.filter(({ isManager }) => isManager).map(({ organisationId }) => organisationId));
	const published = await readPublishedBusinessProfiles(supabase);
	return published.filter((profile) => managed.has(profile.organisationId));
}
