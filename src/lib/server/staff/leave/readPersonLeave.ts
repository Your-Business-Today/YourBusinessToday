import type { SupabaseClient } from '@supabase/supabase-js';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { readLeaveLedger } from './leaveLedger';
import { leaveBalanceFor } from '$lib/data/staff/leave/leaveBalance';
import type { PersonLeave } from '$lib/data/staff/leave/personLeave';
import { leaveYearOf } from '$lib/data/staff/leave/leaveYear';
import { takenAndBooked } from '$lib/data/staff/leave/leaveTaken';
import { leaverHolidayOf } from '$lib/data/staff/leave/leaverHoliday';
import { ukToday } from '$lib/data/ukClock';
import { canAskForLeave, canDecideLeave } from '$lib/data/staff/leave/leaveReach';

/** A person's holiday for the leave year the day falls in; null when the reader may not read them. */
export async function readPersonLeave(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	day: string
): Promise<PersonLeave | null> {
	const view = await openStaffRegister(supabase, keeper);
	const member = findReadableStaffMember(view, staffMemberId);
	if (member === null) return null;
	const ledger = await readLeaveLedger(supabase, member);
	const year = leaveYearOf(ledger.settings, day);
	const balance = leaveBalanceFor(ledger, year);
	return {
		member,
		settings: ledger.settings,
		balance,
		taken: takenAndBooked(ledger.requests, year, ukToday()),
		leaver: leaverHolidayOf(ledger, balance),
		requests: ledger.requests,
		canAsk: canAskForLeave(view.reader, member),
		canDecide: canDecideLeave(view.reader, member, view.register),
		isDirector: view.isDirector,
		isOwn: member.accountId === keeper.accountId
	};
}
