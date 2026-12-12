/** Where absence on the staff register is kept (migration 0359). */
export const absenceTables = {
	absences: 'staff_absences',
	removals: 'staff_absence_removals'
} as const;

export const absenceColumns = 'id, staff_member_id, kind, first_day, last_day, days_counted, is_self_certified, fit_note_document_id, recorded_at';
