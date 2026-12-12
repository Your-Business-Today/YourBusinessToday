import type { SupabaseClient } from '@supabase/supabase-js';
import { ukToday } from '$lib/data/ukClock';
import { validateLeaveOutcome } from '$lib/data/staff/leave/validateLeave';
import { canStillBeCalledOff } from '$lib/data/staff/leave/leaveRequest';
import { leaveRefusals } from '$lib/data/staff/leave/leaveRefusals';
import { leaveDaysInWords } from '$lib/components/staff/leaveWords';
import { openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { findLeaveRequest } from './findLeaveRequest';
import { keepLeaveDecision } from './keepLeaveDecision';
import { emailLeaveApprovers } from './leaveEmails';
import { keptLeave, refusedLeave, type LeaveKeeping } from './leaveKeeping';

/** The person takes back their own request before its first day; their approver is told by email. */
export async function withdrawLeave(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const given = validateLeaveOutcome(input);
	if (typeof given === 'string') return refusedLeave(given);
	const view = await openStaffRegister(supabase, keeper);
	const found = await findLeaveRequest(supabase, view, given.leaveRequestId);
	if (found === null) return refusedLeave(leaveRefusals.noSuchRequest);
	const { member, request } = found;
	if (member.accountId !== keeper.accountId) return refusedLeave(leaveRefusals.notTheirsToWithdraw);
	const today = ukToday();
	if (!canStillBeCalledOff(request, today)) return refusedLeave(leaveRefusals.alreadyOver);
	await keepLeaveDecision(supabase, { ...given, decision: 'withdrawn', decidedBy: keeper.accountId });
	const days = leaveDaysInWords(request);
	await emailLeaveApprovers(supabase, member, view.register, {
		subject: `${member.fullName} has withdrawn a holiday request`,
		sentence: `${member.fullName} no longer needs ${days} off. ${given.reason}`.trim()
	});
	return keptLeave(`Your holiday on ${days} is withdrawn.`);
}
