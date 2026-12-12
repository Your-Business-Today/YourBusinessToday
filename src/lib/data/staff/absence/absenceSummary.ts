import { isSickness, type StaffAbsence } from './staffAbsence';

/** A stretch of days a summary covers: its first and its last day. */
export type SummaryPeriod = { start: string; end: string };

/** One person's absence over a period: sickness spells and days, the Bradford factor, and other absence. */
export type AbsenceSummary = {
	sicknessSpells: number;
	sicknessDays: number;
	bradfordFactor: number;
	otherDays: number;
};

const totalDays = (absences: StaffAbsence[]) => absences.reduce((total, absence) => total + absence.daysCounted, 0);

/** Whether the spell began inside the period, so it counts once, in the period it began. */
export function beganIn(absence: StaffAbsence, period: SummaryPeriod): boolean {
	return absence.firstDay >= period.start && absence.firstDay <= period.end;
}

/** The summary of one person's absence: the Bradford factor is the sickness spells squared times the sickness days. */
export function absenceSummaryOf(absences: StaffAbsence[], period: SummaryPeriod): AbsenceSummary {
	const inPeriod = absences.filter((absence) => beganIn(absence, period));
	const sicknessSpells = inPeriod.filter(isSickness);
	const sicknessDays = totalDays(sicknessSpells);
	return {
		sicknessSpells: sicknessSpells.length,
		sicknessDays,
		bradfordFactor: sicknessSpells.length * sicknessSpells.length * sicknessDays,
		otherDays: totalDays(inPeriod.filter((absence) => !isSickness(absence)))
	};
}
