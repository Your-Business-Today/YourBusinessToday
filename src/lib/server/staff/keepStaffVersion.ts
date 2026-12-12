import type { SupabaseClient } from '@supabase/supabase-js';
import { staffVersionRow } from './staffMemberRecord';
import { staffTables } from './staffStorage';
import type { StaffDetails } from '$lib/data/staff/staffDetails';

/** Keeps the record as a new version: the latest is in force and the ones before it are its history. */
export async function keepStaffVersion(supabase: SupabaseClient, staffMemberId: string, details: StaffDetails, savedBy: string): Promise<void> {
	const { error } = await supabase.from(staffTables.versions).insert(staffVersionRow(staffMemberId, details, savedBy));
	if (error) throw error;
}
