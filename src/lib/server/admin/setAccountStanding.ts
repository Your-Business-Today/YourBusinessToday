import type { SupabaseClient } from '@supabase/supabase-js';

/** Makes an account staff or not, as the service, for the admin page and the connector alike. */
export async function setStaffAccessFor(supabase: SupabaseClient, accountId: string, isStaff: boolean): Promise<void> {
	const { error } = await supabase.from('profiles').update({ is_staff: isStaff }).eq('id', accountId);
	if (error) throw error;
}

/** Restricts an account or lifts the restriction, as the service, for the admin page and the connector alike. */
export async function setAccountRestrictionFor(supabase: SupabaseClient, accountId: string, isRestricted: boolean): Promise<void> {
	const { error } = await supabase.from('profiles').update({ is_restricted: isRestricted }).eq('id', accountId);
	if (error) throw error;
}
