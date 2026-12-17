import type { SupabaseClient } from '@supabase/supabase-js';
import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { businessProfileColumns, businessProfilesTable, toBusinessProfile, type BusinessProfileRow } from './businessProfileRecord';

/** One organisation's profile as the caller may read it: their own, or any published one. Null when there is none. */
export async function readBusinessProfile(supabase: SupabaseClient, organisationId: string): Promise<BusinessProfile | null> {
	const { data, error } = await supabase.from(businessProfilesTable).select(businessProfileColumns).eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return data === null ? null : toBusinessProfile(data as unknown as BusinessProfileRow);
}

/** Every published profile, for the finder to match by skill and place. */
export async function readPublishedBusinessProfiles(supabase: SupabaseClient): Promise<BusinessProfile[]> {
	const { data, error } = await supabase.from(businessProfilesTable).select(businessProfileColumns).eq('is_published', true);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as unknown as BusinessProfileRow[]).map(toBusinessProfile);
}
