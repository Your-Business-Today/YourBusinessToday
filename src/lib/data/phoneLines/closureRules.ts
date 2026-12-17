import type { PhoneLineClosure } from './phoneLine';
import { phoneLineFields, phoneLineLimits, phoneLinePatterns } from './phoneLineLimits';
import { phoneLineRefusals } from './phoneLineRefusals';
import { givenText, lineCodeRefusal } from './phoneLineRules';

export type PhoneLineClosureGiven = Omit<PhoneLineClosure, 'id'> & { lineCode: string };

const lengthOfADay = 10;

function isCalendarDay(day: string): boolean {
	if (!phoneLinePatterns.day.test(day)) return false;
	const moment = new Date(`${day}T00:00:00Z`);
	const time = moment.getTime();
	if (Number.isNaN(time)) return false;
	return moment.toISOString().slice(0, lengthOfADay) === day;
}

function daysRefusal(firstDay: string, lastDay: string): string | null {
	const areDays = isCalendarDay(firstDay) && isCalendarDay(lastDay);
	if (!areDays) return phoneLineRefusals.closureDayNotADay;
	return firstDay <= lastDay ? null : phoneLineRefusals.closureEndsBeforeItStarts;
}

function reasonRefusal(reason: string): string | null {
	if (reason === '') return phoneLineRefusals.closureReasonMissing;
	return reason.length > phoneLineLimits.longestClosureReason ? phoneLineRefusals.closureReasonTooLong : null;
}

/** Days a line is closed, checked against phone_line_closures (0503), or the sentence saying what does not fit. */
export function validatePhoneLineClosure(given: Record<string, string>): PhoneLineClosureGiven | string {
	const closure = {
		lineCode: givenText(given, phoneLineFields.lineCode),
		firstDay: givenText(given, phoneLineFields.firstDay),
		lastDay: givenText(given, phoneLineFields.lastDay),
		reason: givenText(given, phoneLineFields.reason)
	};
	const refusals = [lineCodeRefusal(closure.lineCode), daysRefusal(closure.firstDay, closure.lastDay), reasonRefusal(closure.reason)];
	return refusals.find((refusal) => refusal !== null) ?? closure;
}

export function closureIdOf(given: Record<string, string>): string | null {
	const closureId = givenText(given, phoneLineFields.closureId);
	return phoneLinePatterns.uuid.test(closureId) ? closureId : null;
}

/** Whether a line is closed on a UK day, such as 2026-12-25, by any of its closures. */
export function isClosedOn(closures: PhoneLineClosure[], day: string): boolean {
	return closures.some((closure) => closure.firstDay <= day && day <= closure.lastDay);
}
