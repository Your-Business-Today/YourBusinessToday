import type { SupabaseClient } from '@supabase/supabase-js';
import { staffTables } from './staffStorage';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** Links a login to a record that has none yet; a record already linked keeps its login. */
export async function linkStaffLogin(supabase: SupabaseClient, member: StaffMember, accountId: string | null): Promise<void> {
	if (accountId === null) return;
	const { error } = await supabase.from(staffTables.members).update({ account_id: accountId }).eq('id', member.id).is('account_id', null);
	if (error) throw error;
}
