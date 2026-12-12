import type { SupabaseClient } from '@supabase/supabase-js';
import { readAllowanceOverrides, readLeaveRequests, readLeaveSettings } from './readLeave';
import type { LeaveLedger } from '$lib/data/staff/leave/leaveBalance';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** Everything one person's balance is worked out from: the organisation's settings, their own allowances and requests. */
export async function readLeaveLedger(supabase: SupabaseClient, member: StaffMember): Promise<LeaveLedger> {
	const [settings, overrides, requests] = await Promise.all([
		readLeaveSettings(supabase, member.organisationId),
		readAllowanceOverrides(supabase, member.id),
		readLeaveRequests(supabase, [member.id])
	]);
	return { settings, person: member, overrides, requests };
}
