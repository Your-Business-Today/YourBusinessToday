import { formatBritishDate } from '$lib/data/britishDate';
import { dayPartLabels, leaveStandingLabels } from '$lib/data/staff/leave/leaveRules';
import { isWholeDays, type LeaveDays, type LeaveRequest } from '$lib/data/staff/leave/leaveRequest';
import type { LeaveBalance } from '$lib/data/staff/leave/leaveBalance';

export const holidayPanelTitle = 'Holiday';
export const waitingPanelTitle = 'Holiday waiting for you to decide';
export const settingsPanelTitle = 'How holiday is counted';
export const allowancePanelTitle = 'Set their allowance';
export const nothingWaiting = 'Nobody’s holiday is waiting for you.';
export const noRequests = 'No holiday asked for yet.';
export const settingsSaved = 'Holiday settings saved.';

const oneDay = 1;
const tenths = 10;

/** A count of days, in halves where there are halves. */
export function daysInWords(days: number): string {
	return days === oneDay ? '1 day' : `${days} days`;
}

/** The days a request asks for, written out. */
export function leaveDaysInWords(days: LeaveDays): string {
	const first = formatBritishDate(days.firstDay);
	if (!isWholeDays(days)) return `${first}, ${dayPartLabels[days.dayPart].toLowerCase()}`;
	if (days.firstDay === days.lastDay) return first;
	return `${first} to ${formatBritishDate(days.lastDay)}`;
}

/** One request: its days, what it counts and where it stands. */
export function leaveRequestInWords(request: LeaveRequest): string {
	const standing = leaveStandingLabels[request.standing];
	const reason = request.decisionReason === '' ? '' : `: ${request.decisionReason}`;
	return `${leaveDaysInWords(request)} (${daysInWords(request.daysCounted)}), ${standing.toLowerCase()}${reason}`;
}

/** What was said with a request: the reason given for what became of it, or else the person's own note. */
export function leaveNoteOf(request: LeaveRequest): string {
	const hasReason = request.decisionReason !== '';
	return hasReason ? request.decisionReason : request.note;
}

/** The leave year's balance, line by line. */
export function balanceLines(balance: LeaveBalance): string[] {
	const { override } = balance;
	const allowance = override === null ? 'pro rata' : `set by a director: ${override.reason}`;
	return [
		`Leave year ${formatBritishDate(balance.yearStart)} to ${formatBritishDate(balance.yearEnd)}.`,
		`Allowance ${daysInWords(balance.allowanceDays)} (${allowance}); pro rata would be ${daysInWords(balance.proRataDays)}.`,
		`Carried over ${daysInWords(balance.carriedDays)}. Bank holidays taken from it ${daysInWords(balance.bankHolidayDays)}.`,
		`Approved ${daysInWords(balance.approvedDays)}. Waiting ${daysInWords(balance.waitingDays)}. Left ${daysInWords(balance.leftDays)}.`
	];
}

/** The warning when the allowance falls below the 5.6 weeks the law allows, pro rata. */
export function statutoryWarning(balance: LeaveBalance): string {
	if (!balance.isUnderStatutory) return '';
	const minimum = Math.round(balance.statutoryMinimumDays * tenths) / tenths;
	return `This is under the statutory minimum of about ${daysInWords(minimum)} (5.6 weeks pro rata, bank holidays counted).`;
}
