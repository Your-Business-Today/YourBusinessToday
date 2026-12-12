import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { absenceColumns, absenceTables } from './absenceStorage';
import { parseAbsence } from './absenceRecords';
import type { StaffAbsence } from '$lib/data/staff/absence/staffAbsence';

type Row = Record<string, unknown>;

async function removedAbsenceIds(supabase: SupabaseClient, absenceIds: string[]): Promise<Set<string>> {
	if (absenceIds.length === 0) return new Set();
	const { data, error } = await supabase.from(absenceTables.removals).select('absence_id').in('absence_id', absenceIds);
	if (error) throw error;
	return new Set((data as unknown as Row[]).map((row) => String(row.absence_id)));
}

/** The absence on the records of the people named, earliest first, leaving out any taken off the record. */
export async function readAbsences(supabase: SupabaseClient, staffMemberIds: string[]): Promise<StaffAbsence[]> {
	if (staffMemberIds.length === 0) return [];
	const { data, error } = await supabase
		.from(absenceTables.absences)
		.select(absenceColumns)
		.in('staff_member_id', staffMemberIds)
		.order('first_day', { ascending: true });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const absences = (data as unknown as Row[]).map(parseAbsence);
	const removed = await removedAbsenceIds(
		supabase,
		absences.map((absence) => absence.id)
	);
	return absences.filter((absence) => !removed.has(absence.id));
}
