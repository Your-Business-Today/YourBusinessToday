import { describe, expect, it } from 'vitest';
import { countAbsence, type AbsenceRecord } from './absenceChecks';
import { absenceRefusals } from './absenceRefusals';
import type { AbsenceGiven } from './validateAbsence';

const person = { workingWeekdays: [1, 2, 3, 4, 5], workingDaysPerWeek: 5, startDate: '2026-01-05', leavingDate: null };
const record: AbsenceRecord = { person, absences: [], fitNoteIds: ['fit-note'] };

function sickness(firstDay: string, lastDay: string, fitNoteDocumentId: string | null = null): AbsenceGiven {
	return { kind: 'sickness', firstDay, lastDay, isSelfCertified: true, fitNoteDocumentId };
}

describe('countAbsence', () => {
	it('counts the working days of a spell, skipping the weekend', () => {
		expect(countAbsence(record, sickness('2027-02-04', '2027-02-09'))).toEqual({ daysCounted: 4 });
	});

	it('asks for a fit note once sickness runs past seven days', () => {
		expect(countAbsence(record, sickness('2027-02-01', '2027-02-08'))).toEqual({ refusal: absenceRefusals.needsFitNote });
		expect(countAbsence(record, sickness('2027-02-01', '2027-02-08', 'fit-note'))).toEqual({ daysCounted: 6 });
	});

	it('refuses a document that is not one of their fit notes', () => {
		expect(countAbsence(record, sickness('2027-02-01', '2027-02-02', 'contract'))).toEqual({ refusal: absenceRefusals.notAFitNote });
	});

	it('refuses days before they started and days already recorded', () => {
		expect(countAbsence(record, sickness('2025-12-01', '2025-12-02'))).toEqual({ refusal: absenceRefusals.outsideEmployment });
		const recorded = { ...sickness('2027-03-01', '2027-03-03'), id: 'a', staffMemberId: 'p', daysCounted: 3, recordedAt: '' };
		const clash = countAbsence({ ...record, absences: [recorded] }, sickness('2027-03-03', '2027-03-04'));
		expect(clash).toEqual({ refusal: absenceRefusals.clashes });
	});
});
