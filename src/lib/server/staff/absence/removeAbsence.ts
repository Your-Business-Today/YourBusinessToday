import type { SupabaseClient } from '@supabase/supabase-js';
import { validateAbsenceRemoval } from '$lib/data/staff/absence/validateAbsence';
import { canRemoveAbsence } from '$lib/data/staff/absence/absenceReach';
import { absenceRefusals } from '$lib/data/staff/absence/absenceRefusals';
import { absenceInWords } from '$lib/components/staff/absenceWords';
import { openStaffRegister, type StaffKeeper } from '../staffRegisterView';
import { findAbsence } from './findAbsence';
import { absenceTables } from './absenceStorage';
import { keptLeave, refusedLeave, type LeaveKeeping } from '../leave/leaveKeeping';

/** Their line manager or a director takes an absence recorded by mistake off the record, with the reason; the row stays. */
export async function removeAbsence(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const given = validateAbsenceRemoval(input);
	if (typeof given === 'string') return refusedLeave(given);
	const view = await openStaffRegister(supabase, keeper);
	const found = await findAbsence(supabase, view, given.absenceId);
	if (found === null) return refusedLeave(absenceRefusals.noSuchAbsence);
	const { member, absence } = found;
	if (!canRemoveAbsence(view.reader, member, view.register)) return refusedLeave(absenceRefusals.notTheirsToRemove);
	const { error } = await supabase
		.from(absenceTables.removals)
		.insert({ absence_id: absence.id, reason: given.reason, removed_by: keeper.accountId });
	if (error) throw error;
	return keptLeave(`Taken off ${member.fullName}'s record: ${absenceInWords(absence)}.`);
}
