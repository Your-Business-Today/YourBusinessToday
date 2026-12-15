import type { KeptRow } from '../financials/financialsExport';
import type { StaffNames } from '../activity/staffNames';
import { isKeptTrue, numberOf } from '../labour/labourFigures';
import { cardDayOf, workDayOf } from '../progress/progressDates';

/** One event on a calendar as the portal's agenda listed it. */
export type CalendarEventRow = {
	calendarEventId: string;
	reference: string;
	day: string;
	time: string;
	title: string;
	kind: string;
	lastDay: string;
	project: string;
	isCompanyEvent: boolean;
	isClientVisible: boolean;
	bookedBy: string;
	notes: string;
};

const kindNames = ['Site visit', 'Delivery', 'Meeting', 'Subcontractor attendance', 'Other'];
const otherKind = 4;
const referenceDigits = 4;
const keptDayLength = 10;

/** A calendar's events, soonest first and by time within a day, as the portal's agenda listed them. */
export function calendarEventsOf(events: KeptRow[], projectNames: Map<string, string>, staffNames: StaffNames): CalendarEventRow[] {
	const sorted = [...events].sort((first, second) => sortKeyOf(first).localeCompare(sortKeyOf(second)));
	return sorted.map((event) => calendarEventOf(event, projectNames, staffNames));
}

function calendarEventOf(event: KeptRow, projectNames: Map<string, string>, staffNames: StaffNames): CalendarEventRow {
	const { CalendarEventId = '', ProjectId = '', Title = '', Date: keptDate = '', StartTime = '', EndDate = '', Notes = '' } = event;
	const isCompanyEvent = ProjectId === '';
	return {
		calendarEventId: CalendarEventId,
		reference: `CAL-${String(numberOf(event.Number)).padStart(referenceDigits, '0')}`,
		day: workDayOf(keptDate),
		time: StartTime,
		title: Title,
		kind: kindNames[numberOf(event.Kind)] ?? kindNames[otherKind],
		lastDay: lastDayOf(keptDate, EndDate),
		project: isCompanyEvent ? '' : (projectNames.get(ProjectId) ?? ''),
		isCompanyEvent,
		isClientVisible: isKeptTrue(event.ClientVisible),
		bookedBy: staffNames(event.BookedByEmail || event.CreatedByEmail || ''),
		notes: Notes
	};
}

function lastDayOf(keptDate: string, keptEndDate: string): string {
	if (keptEndDate === '' || keptEndDate.slice(0, keptDayLength) === keptDate.slice(0, keptDayLength)) return '';
	return cardDayOf(keptEndDate);
}

function sortKeyOf(event: KeptRow): string {
	const { Date: keptDate = '', StartTime = '' } = event;
	return `${keptDate.slice(0, keptDayLength)} ${StartTime}`;
}
