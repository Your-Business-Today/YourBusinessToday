import type { AbsenceKind } from '$lib/data/staff/absence/absenceRules';
import type { StaffAbsence } from '$lib/data/staff/absence/staffAbsence';
import type { AbsenceGiven } from '$lib/data/staff/absence/validateAbsence';

type Row = Record<string, unknown>;

export function parseAbsence(row: Row): StaffAbsence {
	return {
		id: String(row.id),
		staffMemberId: String(row.staff_member_id),
		kind: row.kind as AbsenceKind,
		firstDay: String(row.first_day),
		lastDay: String(row.last_day),
		daysCounted: Number(row.days_counted),
		isSelfCertified: row.is_self_certified === true,
		fitNoteDocumentId: row.fit_note_document_id === null ? null : String(row.fit_note_document_id),
		recordedAt: String(row.recorded_at)
	};
}

export function absenceRow(staffMemberId: string, given: AbsenceGiven, daysCounted: number, recordedBy: string): Row {
	return {
		staff_member_id: staffMemberId,
		kind: given.kind,
		first_day: given.firstDay,
		last_day: given.lastDay,
		days_counted: daysCounted,
		is_self_certified: given.isSelfCertified,
		fit_note_document_id: given.fitNoteDocumentId,
		recorded_by: recordedBy
	};
}
