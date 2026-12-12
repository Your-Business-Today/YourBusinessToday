import { monthEnd, monthStart, type MonthKey } from '$lib/data/books/monthKey';
import { englandBankHolidays } from '$lib/data/serviceEnding/englandBankHolidays';
import { daysFrom, weekdayOf } from '../leave/workingDays';
import type { StaffMember } from '../staffDetails';

/** One day of the month along the top of the calendar. */
export type CalendarDay = { day: string; weekday: number; isBankHoliday: boolean };

/** A stretch someone is away, approved holiday or recorded absence alike: the calendar never says which. */
export type TimeAway = { staffMemberId: string; firstDay: string; lastDay: string };

/** One person's row: the days of the month they are off, on days they work. */
export type CalendarRow = { staffMemberId: string; fullName: string; offDays: string[]; offDayCount: number };

/** Who is off in a month, and the bank holidays in it. */
export type TeamCalendar = { month: MonthKey; days: CalendarDay[]; rows: CalendarRow[] };

function calendarDayOf(day: string): CalendarDay {
	return { day, weekday: weekdayOf(day), isBankHoliday: englandBankHolidays.includes(day) };
}

function isAwayOn(away: TimeAway[], day: string): boolean {
	return away.some((stretch) => stretch.firstDay <= day && day <= stretch.lastDay);
}

function rowOf(member: StaffMember, days: CalendarDay[], away: TimeAway[]): CalendarRow {
	const theirs = away.filter((stretch) => stretch.staffMemberId === member.id);
	const worked = days.filter((candidate) => member.workingWeekdays.includes(candidate.weekday) && !candidate.isBankHoliday);
	const offDays = worked.map((candidate) => candidate.day).filter((day) => isAwayOn(theirs, day));
	return { staffMemberId: member.id, fullName: member.fullName, offDays, offDayCount: offDays.length };
}

/** The month's calendar for the people given, marking each day they are off and never why. */
export function teamCalendarOf(month: MonthKey, people: StaffMember[], away: TimeAway[]): TeamCalendar {
	const days = daysFrom(monthStart(month), monthEnd(month)).map(calendarDayOf);
	return { month, days, rows: people.map((member) => rowOf(member, days, away)) };
}

const noDays = 0;

/** The rows of the people off at least one working day in the month. */
export function rowsOfPeopleOff(calendar: TeamCalendar): CalendarRow[] {
	return calendar.rows.filter((row) => row.offDayCount > noDays);
}
