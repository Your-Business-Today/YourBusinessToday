import type { KeyDate, KeyDateKind } from '../keyDates/keyDates';

export type KeyDateWording = {
	title: string;
	detail: (keyDate: KeyDate) => string;
};

export type MissedDeadlineFigures = {
	lateFiling: string;
	daily: string;
	mostInDaily: string;
	sixMonthsLate: string;
	shareOfTax: string;
	firstShare: string;
	firstAfterDays: number;
	secondShare: string;
	secondAfterDays: number;
	yearlyRate: string;
};

export type MissedDeadlineRow = { label: string; detail: string };

export type KeyDatesWording = {
	heading: string;
	lead: string;
	answerChecklist: string;
	nextLabel: string;
	nextIn: (title: string, daysAway: number) => string;
	dayOf: (isoDate: string) => string;
	monthAndYearOf: (isoDate: string) => string;
	datesLabel: string;
	kinds: Record<KeyDateKind, KeyDateWording>;
	makingTaxDigitalTag: string;
	statementDay: (day: number) => string;
	monthly: string;
	statementTitle: string;
	statementDetail: (days: number) => string;
	missedHeading: string;
	missedRows: (figures: MissedDeadlineFigures) => MissedDeadlineRow[];
	pointsPenalty: (points: number, penalty: string) => string;
	missedAdvice: string;
};
