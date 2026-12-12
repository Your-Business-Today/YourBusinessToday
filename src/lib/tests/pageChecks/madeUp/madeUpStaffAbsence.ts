export const madeUpAbsenceMonth = '2026-11';

/** A three-day spell of self-certified sickness on the made-up person's record. */
export const madeUpSicknessOf = (staffMemberId: string) => ({
	id: '44444444-4444-4444-8444-888888888888',
	staff_member_id: staffMemberId,
	kind: 'sickness',
	first_day: '2026-11-16',
	last_day: '2026-11-18',
	days_counted: 3,
	is_self_certified: true,
	fit_note_document_id: null,
	recorded_at: '2026-11-19T09:00:00Z'
});
