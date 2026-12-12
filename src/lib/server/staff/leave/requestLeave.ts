import type { SupabaseClient } from '@supabase/supabase-js';
import { validateLeaveAsked, type LeaveAsked } from '$lib/data/staff/leave/validateLeave';
import { countAskedLeave } from '$lib/data/staff/leave/leaveAskChecks';
import { canAskForLeave } from '$lib/data/staff/leave/leaveReach';
import { leaveRefusals } from '$lib/data/staff/leave/leaveRefusals';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { daysInWords, leaveDaysInWords } from '$lib/components/staff/leaveWords';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { readLeaveLedger } from './leaveLedger';
import { leaveTables } from './leaveStorage';
import { emailLeaveApprovers } from './leaveEmails';
import { keptLeave, refusedLeave, type LeaveKeeping } from './leaveKeeping';

function requestRow(staffMemberId: string, asked: LeaveAsked, daysCounted: number, requestedBy: string) {
	return {
		staff_member_id: staffMemberId,
		first_day: asked.firstDay,
		last_day: asked.lastDay,
		day_part: asked.dayPart,
		days_counted: daysCounted,
		note: asked.note,
		requested_by: requestedBy
	};
}

/** The person, or a director for them, asks for days off; it waits for their approver, who is told by email. */
export async function requestLeave(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	input: Record<string, unknown>
): Promise<LeaveKeeping> {
	const view = await openStaffRegister(supabase, keeper);
	const member = findReadableStaffMember(view, staffMemberId);
	if (member === null) return refusedLeave(staffRecordRefusals.noSuchPerson);
	if (!canAskForLeave(view.reader, member)) return refusedLeave(leaveRefusals.notTheirsToAsk);
	const asked = validateLeaveAsked(input);
	if (typeof asked === 'string') return refusedLeave(asked);
	const count = countAskedLeave(await readLeaveLedger(supabase, member), asked);
	if ('refusal' in count) return refusedLeave(count.refusal);
	const { error } = await supabase.from(leaveTables.requests).insert(requestRow(member.id, asked, count.daysCounted, keeper.accountId));
	if (error) throw error;
	const days = `${leaveDaysInWords(asked)} (${daysInWords(count.daysCounted)})`;
	await emailLeaveApprovers(supabase, member, view.register, {
		subject: `${member.fullName} has asked for holiday`,
		sentence: `${member.fullName} has asked for ${days}. Approve or refuse it on their record.`
	});
	return keptLeave(`Holiday asked for: ${days}. It waits for their approver, who has been emailed.`);
}
