import { describe, expect, it } from 'vitest';
import { absenceSummaryOf } from './absenceSummary';
import type { StaffAbsence } from './staffAbsence';
import type { AbsenceKind } from './absenceRules';

const year = { start: '2027-01-01', end: '2027-12-31' };

function absence(kind: AbsenceKind, firstDay: string, daysCounted: number): StaffAbsence {
	return {
		id: firstDay,
		staffMemberId: 'person',
		kind,
		firstDay,
		lastDay: firstDay,
		daysCounted,
		isSelfCertified: true,
		fitNoteDocumentId: null,
		recordedAt: firstDay
	};
}

describe('absenceSummaryOf', () => {
	it('works out the Bradford factor as spells squared times days, from sickness alone', () => {
		const absences = [absence('sickness', '2027-02-01', 2), absence('sickness', '2027-05-03', 1), absence('unpaid', '2027-06-01', 4)];
		expect(absenceSummaryOf(absences, year)).toEqual({ sicknessSpells: 2, sicknessDays: 3, bradfordFactor: 12, otherDays: 4 });
	});

	it('counts a spell in the year it began, and leaves out the years around it', () => {
		const absences = [absence('sickness', '2026-12-30', 3), absence('sickness', '2028-01-04', 1)];
		expect(absenceSummaryOf(absences, year).bradfordFactor).toBe(0);
	});
});
