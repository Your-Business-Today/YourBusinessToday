import type { SupabaseClient } from '@supabase/supabase-js';
import { openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { readLeaveRequests } from './readLeave';
import { canDecideLeave } from '$lib/data/staff/leave/leaveReach';
import { isWaiting } from '$lib/data/staff/leave/leaveRequest';
import type { WaitingLeave } from '$lib/data/staff/leave/personLeave';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** Every request still waiting whose person's holiday the reader decides, earliest first. */
export async function readLeaveWaiting(supabase: SupabaseClient, keeper: StaffKeeper): Promise<WaitingLeave[]> {
	const view = await openStaffRegister(supabase, keeper);
	const decided = view.readable.filter((member) => canDecideLeave(view.reader, member, view.register));
	const requests = await readLeaveRequests(
		supabase,
		decided.map((member) => member.id)
	);
	const waiting = requests.filter(isWaiting);
	return waiting.map((request) => ({ member: decided.find((member) => member.id === request.staffMemberId) as StaffMember, request }));
}
