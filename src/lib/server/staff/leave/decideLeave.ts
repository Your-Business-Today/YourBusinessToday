import type { SupabaseClient } from '@supabase/supabase-js';
import { validateApproverDecision, validateLeaveOutcome } from '$lib/data/staff/leave/validateLeave';
import { canDecideLeave } from '$lib/data/staff/leave/leaveReach';
import { isWaiting } from '$lib/data/staff/leave/leaveRequest';
import { leaveRefusals } from '$lib/data/staff/leave/leaveRefusals';
import { leaveDaysInWords } from '$lib/components/staff/leaveWords';
import { openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { findLeaveRequest } from './findLeaveRequest';
import { keepLeaveDecision } from './keepLeaveDecision';
import { emailLeavePerson } from './leaveEmails';
import { keptLeave, refusedLeave, type LeaveKeeping } from './leaveKeeping';

/** Their line manager or a director approves or refuses a waiting request; the person is told by email. */
export async function decideLeave(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const given = validateLeaveOutcome(input);
	if (typeof given === 'string') return refusedLeave(given);
	const decisionGiven = validateApproverDecision(input.decision);
	if ('refusal' in decisionGiven) return refusedLeave(decisionGiven.refusal);
	const decision = decisionGiven.value;
	const view = await openStaffRegister(supabase, keeper);
	const found = await findLeaveRequest(supabase, view, given.leaveRequestId);
	if (found === null) return refusedLeave(leaveRefusals.noSuchRequest);
	const { member, request } = found;
	if (!canDecideLeave(view.reader, member, view.register)) return refusedLeave(leaveRefusals.notTheirsToDecide);
	if (!isWaiting(request)) return refusedLeave(leaveRefusals.notWaiting);
	await keepLeaveDecision(supabase, { ...given, decision, decidedBy: keeper.accountId });
	const sentence = `Your holiday on ${leaveDaysInWords(request)} has been ${decision}. ${given.reason}`.trim();
	await emailLeavePerson(supabase, member, { subject: `Your holiday has been ${decision}`, sentence });
	return keptLeave(`${member.fullName}'s holiday on ${leaveDaysInWords(request)} is ${decision}.`);
}
