import { addDays, daysBetween, utcDay, utcDayOf } from '../projects/utcDays';
import { keptDayOf } from './programmeTasks';

/** The Gantt's one ruler: every bar, baseline, push and extension is placed on it, so the sections beneath the tasks line up with them. */
export type ProgrammeRuler = { start: string; end: string; asAt: string };

/** One month's mark along the top of the ruler. */
export type MonthMark = { label: string; style: string };

const marginDays = 3;
const narrowestBarPercent = 0.5;
const wholePercent = 100;
const percentDecimals = 3;
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const twoDigitYear = 2;

/** A ruler spanning every day the chart draws with a few days' margin either side, its today mark at the moment of the export. */
export function rulerSpanning(days: string[], asAt: string): ProgrammeRuler {
	const known = days.filter((day) => day !== '').sort();
	const first = known[0] ?? keptDayOf(asAt);
	const last = known[known.length - 1] ?? first;
	const start = addDays(utcDayOf(first), -marginDays);
	const end = addDays(utcDayOf(last), marginDays);
	const safeEnd = end > start ? end : addDays(start, 1);
	return { start: start.toISOString(), end: safeEnd.toISOString(), asAt };
}

const totalDaysOf = (ruler: ProgrammeRuler): number => daysBetween(new Date(ruler.start), new Date(ruler.end));

function percentAlong(ruler: ProgrammeRuler, day: string): number {
	return (daysBetween(new Date(ruler.start), utcDayOf(day)) / totalDaysOf(ruler)) * wholePercent;
}

/** A percentage as a style value, "12.5%". */
export function asPercent(value: number): string {
	return `${Number(value.toFixed(percentDecimals))}%`;
}

/** Where a bar from one day to another sits on the ruler, never narrower than a sliver. */
export function barStyleOf(ruler: ProgrammeRuler, from: string, to: string): string {
	const left = Math.max(percentAlong(ruler, from), 0);
	const span = (daysBetween(utcDayOf(from), utcDayOf(to)) / totalDaysOf(ruler)) * wholePercent;
	const width = Math.max(span, narrowestBarPercent);
	return `left:${asPercent(left)};width:${asPercent(Math.min(width, wholePercent - left))}`;
}

/** Where a single day sits on the ruler; none when it falls off either end. */
export function pointStyleOf(ruler: ProgrammeRuler, day: string): string | null {
	const along = percentAlong(ruler, day);
	if (along < 0 || along > wholePercent) return null;
	return `left:${asPercent(along)}`;
}

/** Where the day of the export sits, as the portal marked today. */
export const todayStyleOf = (ruler: ProgrammeRuler): string | null => pointStyleOf(ruler, ruler.asAt);

/** The first of every month inside the ruler, "Feb 26". */
export function monthMarksOf(ruler: ProgrammeRuler): MonthMark[] {
	const end = new Date(ruler.end);
	const marks: MonthMark[] = [];
	for (let month = firstOfNextMonth(new Date(ruler.start)); month < end; month = firstOfNextMonth(month)) {
		marks.push({ label: monthLabelOf(month), style: `left:${asPercent(percentAlong(ruler, month.toISOString()))}` });
	}
	return marks;
}

const firstOfNextMonth = (day: Date): Date => utcDay(day.getUTCFullYear(), day.getUTCMonth() + 1, 1);
const monthLabelOf = (month: Date): string => `${monthNames[month.getUTCMonth()]} ${String(month.getUTCFullYear()).slice(-twoDigitYear)}`;
