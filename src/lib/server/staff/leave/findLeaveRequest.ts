import type { SupabaseClient } from '@supabase/supabase-js';
import { findReadableStaffMember, type StaffRegisterView } from '../staffRegisterView';
import { readLeaveRequests } from './readLeave';
import { leaveTables } from './leaveStorage';
import type { LeaveRequest } from '$lib/data/staff/leave/leaveRequest';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** A request and the person it is for, when the reader may read them. */
export type FoundLeaveRequest = { member: StaffMember; request: LeaveRequest };

/** The request of that id, when it is on a record the reader may read; null otherwise, so nothing shows it is there. */
export async function findLeaveRequest(supabase: SupabaseClient, view: StaffRegisterView, leaveRequestId: string): Promise<FoundLeaveRequest | null> {
	const { data, error } = await supabase.from(leaveTables.requests).select('staff_member_id').eq('id', leaveRequestId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const member = findReadableStaffMember(view, String(data.staff_member_id));
	if (member === null) return null;
	const requests = await readLeaveRequests(supabase, [member.id]);
	const request = requests.find((candidate) => candidate.id === leaveRequestId);
	if (request === undefined) return null;
	return { member, request };
}
