import type { SupabaseClient } from '@supabase/supabase-js';
import { monthEnd, monthStart, type MonthKey } from '$lib/data/books/monthKey';
import { teamCalendarOf, type TeamCalendar, type TimeAway } from '$lib/data/staff/absence/teamCalendar';
import type { StaffMember } from '$lib/data/staff/staffDetails';
import { readStaffRegister } from '../readStaffRegister';
import { readLeaveRequests } from '../leave/readLeave';
import { readAbsences } from './readAbsences';
import type { StaffKeeper } from '../staffRegisterView';

const approved = 'approved';

function isEmployedIn(member: StaffMember, month: MonthKey): boolean {
	const { startDate, leavingDate } = member;
	if (startDate > monthEnd(month)) return false;
	return leavingDate === null || leavingDate >= monthStart(month);
}

/** Who on the register is off in the month, from approved holiday and recorded absence, never saying which. */
export async function readTeamCalendar(supabase: SupabaseClient, keeper: StaffKeeper, month: MonthKey): Promise<TeamCalendar> {
	const register = await readStaffRegister(supabase, keeper.organisationId);
	const people = register.filter((member) => isEmployedIn(member, month));
	const ids = people.map((member) => member.id);
	const [requests, absences] = await Promise.all([readLeaveRequests(supabase, ids), readAbsences(supabase, ids)]);
	const holiday = requests.filter((request) => request.standing === approved);
	const away: TimeAway[] = [...holiday, ...absences].map(({ staffMemberId, firstDay, lastDay }) => ({ staffMemberId, firstDay, lastDay }));
	return teamCalendarOf(month, people, away);
}
