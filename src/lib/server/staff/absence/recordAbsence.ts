import type { SupabaseClient } from '@supabase/supabase-js';
import { validateAbsence } from '$lib/data/staff/absence/validateAbsence';
import { countAbsence } from '$lib/data/staff/absence/absenceChecks';
import { canRecordAbsence } from '$lib/data/staff/absence/absenceReach';
import { absenceRefusals } from '$lib/data/staff/absence/absenceRefusals';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { absenceInWords } from '$lib/components/staff/absenceWords';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { readStaffDocuments } from '../readStaffDocuments';
import { readAbsences } from './readAbsences';
import { absenceRow } from './absenceRecords';
import { absenceTables } from './absenceStorage';
import { keptLeave, refusedLeave, type LeaveKeeping } from '../leave/leaveKeeping';
import type { StaffMember } from '$lib/data/staff/staffDetails';

const fitNote = 'fit_note';

async function fitNoteIdsOf(supabase: SupabaseClient, member: StaffMember): Promise<string[]> {
	const documents = await readStaffDocuments(supabase, member.id);
	return documents.filter((document) => document.kind === fitNote).map((document) => document.id);
}

/** The person, their line manager or a director records a spell of absence, with its kind and never a medical reason. */
export async function recordAbsence(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	input: Record<string, unknown>
): Promise<LeaveKeeping> {
	const view = await openStaffRegister(supabase, keeper);
	const member = findReadableStaffMember(view, staffMemberId);
	if (member === null) return refusedLeave(staffRecordRefusals.noSuchPerson);
	if (!canRecordAbsence(view.reader, member, view.register)) return refusedLeave(absenceRefusals.notTheirsToRecord);
	const given = validateAbsence(input);
	if (typeof given === 'string') return refusedLeave(given);
	const [absences, fitNoteIds] = await Promise.all([readAbsences(supabase, [member.id]), fitNoteIdsOf(supabase, member)]);
	const count = countAbsence({ person: member, absences, fitNoteIds }, given);
	if ('refusal' in count) return refusedLeave(count.refusal);
	const { error } = await supabase.from(absenceTables.absences).insert(absenceRow(member.id, given, count.daysCounted, keeper.accountId));
	if (error) throw error;
	return keptLeave(`Recorded on ${member.fullName}'s record: ${absenceInWords({ ...given, daysCounted: count.daysCounted })}.`);
}
