import { keptDayOf } from './labourFigures';

/** The portal's AbsenceKind, by the number the export kept. */
export const AbsenceKind = { holiday: '0', halfDay: '1', notWorked: '2', sick: '3' } as const;

const absenceLabels: Record<string, string> = {
	[AbsenceKind.holiday]: 'Holiday',
	[AbsenceKind.halfDay]: 'Half day',
	[AbsenceKind.notWorked]: 'Not worked',
	[AbsenceKind.sick]: 'Sick'
};

const halfADay = 0.5;
const wholeDay = 1;

/** One day a worker was recorded off, as the portal's WorkerAbsences table kept it. */
export type LabourAbsence = { workerId: string; day: string; label: string; daysOff: number; plannedDays: number };

/** An absence from its archived row. */
export function labourAbsenceOf(fields: Record<string, string>): LabourAbsence {
	const kind = fields.Kind ?? AbsenceKind.holiday;
	const isHalfDay = kind === AbsenceKind.halfDay;
	return {
		workerId: fields.WorkerId ?? '',
		day: keptDayOf(fields.Date),
		label: absenceLabels[kind] ?? absenceLabels[AbsenceKind.holiday],
		daysOff: isHalfDay ? halfADay : wholeDay,
		plannedDays: isHalfDay ? halfADay : 0
	};
}
