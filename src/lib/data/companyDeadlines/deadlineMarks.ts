import { addDays } from '$lib/data/calendarDays';
import type { CompanyDeadline } from './companyDeadline';

export const deadlineMarkLimits = { longestKey: 80 } as const;

/** How many days ahead of the day a deadline falls due its warning goes out. */
export const deadlineWarningDays = 14;

/** What is kept of one deadline on one day: whether its warning went, and whether it was marked done. */
export type DeadlineMark = { deadlineKey: string; dueOn: string; warnedOn: string | null; isDone: boolean };

/** The deadline a mark names: its key and the day it falls due. */
export type MarkedDeadline = { deadlineKey: string; dueOn: string };

export function isMarkOf(mark: MarkedDeadline, deadline: CompanyDeadline): boolean {
	return mark.deadlineKey === deadline.key && mark.dueOn === deadline.dueOn;
}

/** The deadlines with whether each was marked done. */
export function withMarks(deadlines: CompanyDeadline[], marks: DeadlineMark[]): CompanyDeadline[] {
	return deadlines.map((deadline) => ({ ...deadline, isDone: marks.some((mark) => mark.isDone && isMarkOf(mark, deadline)) }));
}

/** A deadline not yet done that falls due within the warning days, or is already past. */
export function isDueSoon(deadline: CompanyDeadline, today: string): boolean {
	if (deadline.isDone) return false;
	return deadline.dueOn <= addDays(today, deadlineWarningDays);
}

/** The deadlines due soon whose warning has not gone yet. */
export function deadlinesToWarnOf(deadlines: CompanyDeadline[], marks: DeadlineMark[], today: string): CompanyDeadline[] {
	const isWarned = (deadline: CompanyDeadline) => marks.some((mark) => mark.warnedOn !== null && isMarkOf(mark, deadline));
	return deadlines.filter((deadline) => isDueSoon(deadline, today) && !isWarned(deadline));
}

/** Whether a warning of the deadline a mark names has gone already. */
export function isWarnedOf(marks: DeadlineMark[], marked: MarkedDeadline): boolean {
	return marks.some((mark) => mark.warnedOn !== null && mark.deadlineKey === marked.deadlineKey && mark.dueOn === marked.dueOn);
}
