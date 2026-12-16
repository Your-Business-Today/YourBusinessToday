import { keptDayOf } from './programmeTasks';
import { londonTimeZone } from '$lib/data/ukClock';

const britishLocale = 'en-GB';
const takenAtFormat: Intl.DateTimeFormatOptions = { timeZone: londonTimeZone, day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' };

/** A snapshot of the programme the portal kept, to measure movement against. */
export type ProgrammeBaseline = {
	programmeBaselineId: string;
	label: string;
	takenAt: string;
	takenByEmail: string;
};

/** One task as a baseline held it. */
export type ProgrammeBaselineTask = {
	programmeBaselineId: string;
	programmeTaskId: string;
	title: string;
	plannedStart: string;
	plannedEnd: string;
};

/** A baseline from its archived row. */
export function programmeBaselineOf(fields: Record<string, string>): ProgrammeBaseline {
	return {
		programmeBaselineId: fields.ProgrammeBaselineId ?? '',
		label: fields.Label ?? '',
		takenAt: fields.TakenAt ?? '',
		takenByEmail: fields.TakenByEmail ?? ''
	};
}

/** A baselined task from its archived row. */
export function programmeBaselineTaskOf(fields: Record<string, string>): ProgrammeBaselineTask {
	return {
		programmeBaselineId: fields.ProgrammeBaselineId ?? '',
		programmeTaskId: fields.ProgrammeTaskId ?? '',
		title: fields.Title ?? '',
		plannedStart: keptDayOf(fields.PlannedStart),
		plannedEnd: keptDayOf(fields.PlannedEnd)
	};
}

/** The baselines newest first; the first is the one the programme was measured against. */
export function newestBaselinesFirst(baselines: ProgrammeBaseline[]): ProgrammeBaseline[] {
	return [...baselines].sort((first, second) => second.takenAt.localeCompare(first.takenAt));
}

/** When and by whom a baseline was taken, as the portal listed it: "taken 8 Sep 2026, 09:34 by nigel@…". */
export function takenLineOf(baseline: ProgrammeBaseline): string {
	const takenAt = new Date(baseline.takenAt).toLocaleString(britishLocale, takenAtFormat);
	return `taken ${takenAt} by ${baseline.takenByEmail}`;
}
