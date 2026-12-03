import { capturePageKindLabels, type CapturePageKind } from './captureRules';
import { formatBritishDate } from './britishDate';

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const stillHeld = 'now';
const notGiven = '?';

/** A profile date, YYYY or YYYY-MM, as a reader says it: 2015, or Mar 2015. */
export function spokenProfileDate(date: string): string {
	const [year, month] = date.split('-');
	if (month === undefined) return year;
	return `${monthNames[Number(month) - 1]} ${year}`;
}

/** When a position was held: Mar 2015 – now, 2009 – 2014, or nothing when the profile gives no dates. */
export function heldBetween(position: { startedOn: string | null; endedOn: string | null; isCurrent: boolean }): string {
	const ended = position.isCurrent ? stillHeld : position.endedOn;
	if (position.startedOn === null && ended === null) return '';
	const from = position.startedOn === null ? notGiven : spokenProfileDate(position.startedOn);
	const to = ended === null ? notGiven : spokenProfileDate(ended);
	return `${from} – ${to}`;
}

type CaptureNamed = { id: string; pageKind: CapturePageKind; suppliedAt: string };

/** What each capture is called beside a fact read from it: the kind of page and the day it was supplied. */
export function captureNames(captures: CaptureNamed[]): Map<string, string> {
	const named = captures.map((capture) => [capture.id, `${capturePageKindLabels[capture.pageKind]}, ${formatBritishDate(capture.suppliedAt)}`] as const);
	return new Map(named);
}
