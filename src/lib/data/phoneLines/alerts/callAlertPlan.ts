import { isBankHoliday } from '$lib/legacyArchives/jbb/projects/englandBankHolidays';
import { ukClockAt } from '$lib/data/ukClock';
import type { ArchivedCall } from '../archivedCall';
import { isClosedOn } from '../closureRules';
import type { PhoneLineClosure } from '../phoneLine';
import { isFailedCall } from './callFailures';

/** A line as the alerts read it on one day: who hears of it, when its office closes, and what happened on it today. */
export type LineDay = {
	lineId: string;
	organisationId: string;
	lineCode: string;
	lineName: string;
	companyName: string;
	mailbox: string;
	closesAt: string;
	closures: PhoneLineClosure[];
	callsToday: number;
	agentCallsToday: ArchivedCall[];
	alertedCallIds: string[];
	isQuietDayAlerted: boolean;
};

/** What a line's company is told: the calls that failed and are not yet told of, and whether the line has gone quiet. */
export type LineAlert = LineDay & { failedCalls: ArchivedCall[]; failedCount: number; isQuiet: boolean };

const Weekdays = { sunday: 0, saturday: 6 } as const;

/** Whether a line should take calls on a day: Monday to Friday, not a bank holiday, and not a day the line is closed. */
export function isWorkingDay(closures: PhoneLineClosure[], day: string): boolean {
	const date = new Date(`${day}T00:00:00Z`);
	const weekday = date.getUTCDay();
	const isWeekend = weekday === Weekdays.saturday || weekday === Weekdays.sunday;
	return !isWeekend && !isBankHoliday(date) && !isClosedOn(closures, day);
}

/** Whether the line took no call all of a working day, judged once its office has closed and not told before. */
export function isQuietLine(line: LineDay, now: Date): boolean {
	const clock = ukClockAt(now);
	const isDayOver = clock.time >= line.closesAt;
	const hasNoCalls = line.callsToday === 0;
	return isDayOver && hasNoCalls && !line.isQuietDayAlerted && isWorkingDay(line.closures, clock.date);
}

function failedCallsToTell(line: LineDay): ArchivedCall[] {
	const failed = line.agentCallsToday.filter((call) => isFailedCall(call.endedReason));
	return failed.filter((call) => !line.alertedCallIds.includes(call.id));
}

function alertOf(line: LineDay, now: Date): LineAlert {
	const failedCalls = failedCallsToTell(line);
	return { ...line, failedCalls, failedCount: failedCalls.length, isQuiet: isQuietLine(line, now) };
}

/** The alerts due now: each line with a failed call not yet told of, or that has gone quiet today. */
export function callAlertsDue(lines: LineDay[], now: Date): LineAlert[] {
	return lines.map((line) => alertOf(line, now)).filter((alert) => alert.failedCount > 0 || alert.isQuiet);
}
