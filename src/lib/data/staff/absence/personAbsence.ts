import type { StaffDocument } from '../staffDocument';
import type { StaffMember } from '../staffDetails';
import type { AbsenceSummary, SummaryPeriod } from './absenceSummary';
import type { StaffAbsence } from './staffAbsence';

/** One person's absence as the reader sees it: every spell, the leave year's summary, their fit notes and what the reader may do. */
export type PersonAbsence = {
	absences: StaffAbsence[];
	period: SummaryPeriod;
	summary: AbsenceSummary;
	fitNotes: StaffDocument[];
	canRecord: boolean;
	canRemove: boolean;
};

/** One person's line in the directors' absence summary. */
export type PersonAbsenceSummary = { member: StaffMember; summary: AbsenceSummary };
