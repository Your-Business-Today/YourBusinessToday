import type { SupabaseClient } from '@supabase/supabase-js';
import { absenceSummaryOf } from '$lib/data/staff/absence/absenceSummary';
import { canRecordAbsence, canRemoveAbsence } from '$lib/data/staff/absence/absenceReach';
import { leaveYearOf } from '$lib/data/staff/leave/leaveYear';
import type { PersonAbsence } from '$lib/data/staff/absence/personAbsence';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { readStaffDocuments } from '../readStaffDocuments';
import { readLeaveSettings } from '../leave/readLeave';
import { readAbsences } from './readAbsences';

const fitNote = 'fit_note';

/** A person's absence, summed up for the leave year the day falls in; null when the reader may not read them. */
export async function readPersonAbsence(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	day: string
): Promise<PersonAbsence | null> {
	const view = await openStaffRegister(supabase, keeper);
	const member = findReadableStaffMember(view, staffMemberId);
	if (member === null) return null;
	const [settings, absences, documents] = await Promise.all([
		readLeaveSettings(supabase, keeper.organisationId),
		readAbsences(supabase, [member.id]),
		readStaffDocuments(supabase, member.id)
	]);
	const period = leaveYearOf(settings, day);
	return {
		absences,
		period,
		summary: absenceSummaryOf(absences, period),
		fitNotes: documents.filter((document) => document.kind === fitNote),
		canRecord: canRecordAbsence(view.reader, member, view.register),
		canRemove: canRemoveAbsence(view.reader, member, view.register)
	};
}
