import type { SupabaseClient } from '@supabase/supabase-js';
import { absenceSummaryOf } from '$lib/data/staff/absence/absenceSummary';
import { leaveYearOf, type LeaveYear } from '$lib/data/staff/leave/leaveYear';
import type { PersonAbsenceSummary } from '$lib/data/staff/absence/personAbsence';
import { openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { readLeaveSettings } from '../leave/readLeave';
import { readAbsences } from './readAbsences';

/** The directors' summary: each person's absence for the leave year the day falls in. */
export type AbsenceSummaries = { period: LeaveYear; people: PersonAbsenceSummary[] };

/** Every person's absence for the leave year, for a sitting director alone; null for anyone else. */
export async function readAbsenceSummaries(supabase: SupabaseClient, keeper: StaffKeeper, day: string): Promise<AbsenceSummaries | null> {
	const view = await openStaffRegister(supabase, keeper);
	if (!view.isDirector) return null;
	const { register } = view;
	const settings = await readLeaveSettings(supabase, keeper.organisationId);
	const period = leaveYearOf(settings, day);
	const absences = await readAbsences(
		supabase,
		register.map((member) => member.id)
	);
	const people = register.map((member) => {
		const theirs = absences.filter((absence) => absence.staffMemberId === member.id);
		return { member, summary: absenceSummaryOf(theirs, period) };
	});
	return { period, people };
}
