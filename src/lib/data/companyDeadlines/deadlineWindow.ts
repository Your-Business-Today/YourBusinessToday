import { monthCountOf, type MonthCount } from './monthDays';

/** How far ahead the recurring deadlines are listed: the next six months, so the calendar stays readable. */
export const deadlineHorizonMonths = 6;

/** The days a recurring deadline is listed between: from today to the end of the month six months on. */
export type DeadlineWindow = { today: string; firstMonth: MonthCount; lastMonth: MonthCount };

export function deadlineWindowFrom(today: string): DeadlineWindow {
	const firstMonth = monthCountOf(today);
	return { today, firstMonth, lastMonth: firstMonth + deadlineHorizonMonths };
}

export function isInWindow(window: DeadlineWindow, dueOn: string): boolean {
	const dueMonth = monthCountOf(dueOn);
	return dueOn >= window.today && dueMonth <= window.lastMonth;
}
