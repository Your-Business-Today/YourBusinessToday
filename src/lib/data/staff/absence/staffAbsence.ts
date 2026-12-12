import { daysBetween } from '$lib/data/demo/demoDates';
import { sickness, type AbsenceKind } from './absenceRules';

/** One spell of absence on a person's record. */
export type StaffAbsence = {
	id: string;
	staffMemberId: string;
	kind: AbsenceKind;
	firstDay: string;
	lastDay: string;
	daysCounted: number;
	isSelfCertified: boolean;
	fitNoteDocumentId: string | null;
	recordedAt: string;
};

const sameDay = 1;

export function isSickness(absence: { kind: AbsenceKind }): boolean {
	return absence.kind === sickness;
}

/** The calendar days a spell runs, first and last included, as a fit note is counted. */
export function calendarDaysOf(spell: { firstDay: string; lastDay: string }): number {
	return daysBetween(spell.firstDay, spell.lastDay) + sameDay;
}
