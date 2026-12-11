import { isCalendarDate } from '$lib/data/calendarDate';
import { deadlineMarkLimits, type MarkedDeadline } from './deadlineMarks';

/** The deadline a person marks done, or a refusal naming the field and its limit. */
export function validateMarkedDeadline(input: Record<string, unknown>): MarkedDeadline | string {
	const deadlineKey = String(input.deadlineKey ?? '').trim();
	const dueOn = String(input.dueOn ?? '').trim();
	const isKeyTooLong = deadlineKey.length > deadlineMarkLimits.longestKey;
	if (deadlineKey === '' || isKeyTooLong) return `deadlineKey is 1 to ${deadlineMarkLimits.longestKey} characters, as read_company_deadlines gives it.`;
	if (!isCalendarDate(dueOn)) return 'dueOn is the day the deadline falls due, as YYYY-MM-DD.';
	return { deadlineKey, dueOn };
}
