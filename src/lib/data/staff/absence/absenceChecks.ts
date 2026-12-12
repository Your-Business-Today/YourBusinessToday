import { countLeaveDays } from '../leave/workingDays';
import { wholeDays } from '../leave/leaveRules';
import type { LeavePerson } from '../leave/leaveAllowance';
import { absenceLimits as limits } from './absenceRules';
import { absenceRefusals as refusals } from './absenceRefusals';
import { calendarDaysOf, isSickness, type StaffAbsence } from './staffAbsence';
import type { AbsenceGiven } from './validateAbsence';

/** What a new absence is set against: the person's working week, the absence already on their record, and their fit notes. */
export type AbsenceRecord = { person: LeavePerson; absences: StaffAbsence[]; fitNoteIds: string[] };

/** The days an absence counts once every check passes, or why it is refused. */
export type AbsenceCount = { daysCounted: number } | { refusal: string };

function isOutsideEmployment(person: LeavePerson, given: AbsenceGiven): boolean {
	if (given.firstDay < person.startDate) return true;
	return person.leavingDate !== null && given.lastDay > person.leavingDate;
}

function clashesWithRecordedAbsence(given: AbsenceGiven, absences: StaffAbsence[]): boolean {
	return absences.some((absence) => absence.firstDay <= given.lastDay && given.firstDay <= absence.lastDay);
}

function needsFitNote(given: AbsenceGiven): boolean {
	return isSickness(given) && calendarDaysOf(given) > limits.longestSelfCertifiedDays;
}

function fitNoteRefusal(given: AbsenceGiven, fitNoteIds: string[]): string | null {
	const { fitNoteDocumentId } = given;
	if (fitNoteDocumentId === null) return needsFitNote(given) ? refusals.needsFitNote : null;
	if (fitNoteIds.includes(fitNoteDocumentId)) return null;
	return refusals.notAFitNote;
}

function placementRefusal(record: AbsenceRecord, given: AbsenceGiven): string | null {
	if (isOutsideEmployment(record.person, given)) return refusals.outsideEmployment;
	if (clashesWithRecordedAbsence(given, record.absences)) return refusals.clashes;
	return fitNoteRefusal(given, record.fitNoteIds);
}

/** Counts a new absence over the person's working days, bank holidays skipped, once it fits their record. */
export function countAbsence(record: AbsenceRecord, given: AbsenceGiven): AbsenceCount {
	const refusal = placementRefusal(record, given);
	if (refusal !== null) return { refusal };
	const { workingWeekdays } = record.person;
	return { daysCounted: countLeaveDays(workingWeekdays, given.firstDay, given.lastDay, wholeDays) };
}
