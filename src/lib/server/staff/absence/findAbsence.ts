import type { SupabaseClient } from '@supabase/supabase-js';
import { findReadableStaffMember, type StaffRegisterView } from '../staffRegisterView';
import { readAbsences } from './readAbsences';
import { absenceTables } from './absenceStorage';
import type { StaffAbsence } from '$lib/data/staff/absence/staffAbsence';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** An absence still on the record and the person it is theirs, when the reader may read them. */
export type FoundAbsence = { member: StaffMember; absence: StaffAbsence };

/** The absence of that id still on a record the reader may read; null otherwise, so nothing shows it is there. */
export async function findAbsence(supabase: SupabaseClient, view: StaffRegisterView, absenceId: string): Promise<FoundAbsence | null> {
	const { data, error } = await supabase.from(absenceTables.absences).select('staff_member_id').eq('id', absenceId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const member = findReadableStaffMember(view, String(data.staff_member_id));
	if (member === null) return null;
	const absences = await readAbsences(supabase, [member.id]);
	const absence = absences.find((candidate) => candidate.id === absenceId);
	if (absence === undefined) return null;
	return { member, absence };
}
