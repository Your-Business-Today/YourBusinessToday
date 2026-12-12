import type { SupabaseClient } from '@supabase/supabase-js';
import { ukToday } from '$lib/data/ukClock';
import { validateLeaveOutcome } from '$lib/data/staff/leave/validateLeave';
import { canStillBeCalledOff } from '$lib/data/staff/leave/leaveRequest';
import { canDecideLeave } from '$lib/data/staff/leave/leaveReach';
import { leaveRefusals } from '$lib/data/staff/leave/leaveRefusals';
import { leaveDaysInWords } from '$lib/components/staff/leaveWords';
import { openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { findLeaveRequest } from './findLeaveRequest';
import { keepLeaveDecision } from './keepLeaveDecision';
import { emailLeavePerson } from './leaveEmails';
import { keptLeave, refusedLeave, type LeaveKeeping } from './leaveKeeping';

/** Their line manager or a director calls off a request before its first day; the person is told by email. */
export async function cancelLeave(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const given = validateLeaveOutcome(input);
	if (typeof given === 'string') return refusedLeave(given);
	const view = await openStaffRegister(supabase, keeper);
	const found = await findLeaveRequest(supabase, view, given.leaveRequestId);
	if (found === null) return refusedLeave(leaveRefusals.noSuchRequest);
	const { member, request } = found;
	if (!canDecideLeave(view.reader, member, view.register)) return refusedLeave(leaveRefusals.notTheirsToDecide);
	const today = ukToday();
	if (!canStillBeCalledOff(request, today)) return refusedLeave(leaveRefusals.alreadyOver);
	await keepLeaveDecision(supabase, { ...given, decision: 'cancelled', decidedBy: keeper.accountId });
	const days = leaveDaysInWords(request);
	const sentence = `Your holiday on ${days} has been cancelled. ${given.reason}`.trim();
	await emailLeavePerson(supabase, member, { subject: 'Your holiday has been cancelled', sentence });
	return keptLeave(`${member.fullName}'s holiday on ${days} is cancelled.`);
}
