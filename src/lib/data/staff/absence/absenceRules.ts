/** The choices and limits of absence on the staff register (migration 0359), stated once for the service and the form. */
export const absenceLimits = {
	reason: 500,
	longestSelfCertifiedDays: 7
} as const;

export const absenceKinds = ['sickness', 'compassionate', 'unpaid', 'other'] as const;

export type AbsenceKind = (typeof absenceKinds)[number];

export const sickness: AbsenceKind = 'sickness';

export const absenceKindLabels: Record<AbsenceKind, string> = {
	sickness: 'Sickness',
	compassionate: 'Compassionate leave',
	unpaid: 'Unpaid leave',
	other: 'Other absence'
};
