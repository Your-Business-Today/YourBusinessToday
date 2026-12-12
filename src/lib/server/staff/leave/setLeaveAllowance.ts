import type { SupabaseClient } from '@supabase/supabase-js';
import { validateAllowance, type AllowanceGiven } from '$lib/data/staff/leave/validateLeave';
import { leaveRefusals } from '$lib/data/staff/leave/leaveRefusals';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { isLeaveYearStart, leaveYearOf } from '$lib/data/staff/leave/leaveYear';
import { leaveBalanceFor } from '$lib/data/staff/leave/leaveBalance';
import { daysInWords, statutoryWarning } from '$lib/components/staff/leaveWords';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { readLeaveLedger } from './leaveLedger';
import { leaveTables } from './leaveStorage';
import { keptLeave, refusedLeave, type LeaveKeeping } from './leaveKeeping';

function allowanceRow(staffMemberId: string, given: AllowanceGiven, setBy: string) {
	return {
		staff_member_id: staffMemberId,
		leave_year_start: given.leaveYearStart,
		allowance_days: given.allowanceDays,
		reason: given.reason,
		set_by: setBy
	};
}

/** A director sets a person's own allowance for one leave year, with the reason, in place of the pro-rata one. */
export async function setLeaveAllowance(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	input: Record<string, unknown>
): Promise<LeaveKeeping> {
	const view = await openStaffRegister(supabase, keeper);
	if (!view.isDirector) return refusedLeave(leaveRefusals.notADirector);
	const member = findReadableStaffMember(view, staffMemberId);
	if (member === null) return refusedLeave(staffRecordRefusals.noSuchPerson);
	const given = validateAllowance(input);
	if (typeof given === 'string') return refusedLeave(given);
	const ledger = await readLeaveLedger(supabase, member);
	if (!isLeaveYearStart(ledger.settings, given.leaveYearStart)) return refusedLeave(leaveRefusals.notAYearStart);
	const { error } = await supabase.from(leaveTables.allowances).insert(allowanceRow(member.id, given, keeper.accountId));
	if (error) throw error;
	const override = { ...given, setAt: new Date().toISOString() };
	const balance = leaveBalanceFor({ ...ledger, overrides: [override] }, leaveYearOf(ledger.settings, given.leaveYearStart));
	return keptLeave(`${member.fullName}'s allowance is now ${daysInWords(given.allowanceDays)}. ${statutoryWarning(balance)}`.trim());
}
