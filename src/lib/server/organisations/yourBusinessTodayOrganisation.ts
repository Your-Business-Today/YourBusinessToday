import type { SupabaseClient } from '@supabase/supabase-js';

/** The id of Your Business Today's own organisation, whose registers hold the businesses that come to YBT itself. */
export async function yourBusinessTodayOrganisationId(supabase: SupabaseClient): Promise<string> {
	const { data, error } = await supabase.rpc('your_business_today_organisation_id');
	if (error) throw error;
	return (data ?? '') as string;
}
