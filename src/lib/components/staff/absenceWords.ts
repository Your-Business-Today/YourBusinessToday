import { formatBritishDate } from '$lib/data/britishDate';
import { absenceKindLabels } from '$lib/data/staff/absence/absenceRules';
import { isSickness, type StaffAbsence } from '$lib/data/staff/absence/staffAbsence';
import type { AbsenceSummary } from '$lib/data/staff/absence/absenceSummary';
import { daysInWords } from './leaveWords';

export const absencePanelTitle = 'Absence';
export const absenceSummaryPanelTitle = 'Absence this leave year';
export const noAbsence = 'No absence recorded.';
export const calendarTitle = 'Who is off';

type AbsenceShown = Pick<StaffAbsence, 'kind' | 'firstDay' | 'lastDay' | 'daysCounted' | 'isSelfCertified' | 'fitNoteDocumentId'>;

/** The days of an absence, written out. */
export function absenceDaysInWords(absence: Pick<StaffAbsence, 'firstDay' | 'lastDay'>): string {
	const first = formatBritishDate(absence.firstDay);
	if (absence.firstDay === absence.lastDay) return first;
	return `${first} to ${formatBritishDate(absence.lastDay)}`;
}

/** How a spell of sickness is evidenced: a fit note, self-certified, or neither yet. */
export function evidenceInWords(absence: AbsenceShown): string {
	if (!isSickness(absence)) return '';
	if (absence.fitNoteDocumentId !== null) return 'fit note kept';
	return absence.isSelfCertified ? 'self-certified' : 'not yet certified';
}

/** One absence: its kind, its days, what it counts and how sickness is evidenced. */
export function absenceInWords(absence: AbsenceShown): string {
	const evidence = evidenceInWords(absence);
	const counted = `${absenceKindLabels[absence.kind]}, ${absenceDaysInWords(absence)} (${daysInWords(absence.daysCounted)})`;
	return evidence === '' ? counted : `${counted}, ${evidence}`;
}

/** A person's absence over the period, in one line. */
export function absenceSummaryInWords(summary: AbsenceSummary): string {
	const spells = summary.sicknessSpells === 1 ? '1 spell' : `${summary.sicknessSpells} spells`;
	const sickness = `Sickness: ${spells}, ${daysInWords(summary.sicknessDays)}, Bradford factor ${summary.bradfordFactor}`;
	return `${sickness}. Other absence: ${daysInWords(summary.otherDays)}.`;
}
