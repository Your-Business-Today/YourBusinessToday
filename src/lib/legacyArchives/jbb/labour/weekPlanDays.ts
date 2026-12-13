import type { BadgeTone } from '$lib/components/site/badgeTones';
import { TimesheetStatus } from './archivedTimesheet';
import { totalOf, type LabourDay } from './labourDays';
import type { LabourAbsence } from './labourAbsences';

/** One worker's day on the planner: logged hours with their standing, else in or the absence recorded. */
export type PlanDay = {
	day: string;
	isLogged: boolean;
	isIn: boolean;
	label: string;
	tone: BadgeTone;
	plannedDays: number;
	actualCost: number;
};

const wholeDay = 1;
const inLabel = 'In';

/** A worker's day from the timesheets and absence kept for it. */
export function planDayOf(day: string, logged: LabourDay[], absence: LabourAbsence | undefined): PlanDay {
	const isIn = absence === undefined;
	const plannedDays = absence?.plannedDays ?? wholeDay;
	if (logged.length > 0) return loggedDayOf(day, logged, isIn, plannedDays);
	return { day, isLogged: false, isIn, label: absence?.label ?? inLabel, tone: isIn ? 'positive' : 'neutral', plannedDays, actualCost: 0 };
}

function loggedDayOf(day: string, logged: LabourDay[], isIn: boolean, plannedDays: number): PlanDay {
	const hours = totalOf(logged.map((entry) => entry.hours));
	return { day, isLogged: true, isIn, label: `${hours} h`, tone: toneOf(logged), plannedDays, actualCost: totalOf(logged.map((entry) => entry.cost)) };
}

function toneOf(logged: LabourDay[]): BadgeTone {
	if (logged.every((entry) => entry.status === TimesheetStatus.approved)) return 'positive';
	if (logged.some((entry) => entry.status === TimesheetStatus.rejected)) return 'negative';
	return 'neutral';
}

const weekdayNames = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: '2-digit', timeZone: 'UTC' });

/** A planner column's heading, as the portal wrote it: "Mon 16". */
export function weekdayHeadingOf(day: string): string {
	return weekdayNames.format(new Date(`${day}T00:00:00Z`)).replace(',', '');
}
