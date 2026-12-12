import { balanceLines, leaveRequestInWords, statutoryWarning } from '$lib/components/staff/leaveWords';
import { formatBritishDate } from '$lib/data/britishDate';
import { takenLines } from '$lib/components/staff/leaveFigureWords';
import type { LeaveSettings } from '$lib/data/staff/leave/leaveSettings';
import type { PersonLeave, WaitingLeave } from '$lib/data/staff/leave/personLeave';

/** How the organisation counts holiday, in words. */
export function describeLeaveSettings(organisationName: string, settings: LeaveSettings): string {
	const bankHolidays = settings.areBankHolidaysIncluded ? 'come out of the allowance' : 'are on top of the allowance';
	return [
		`How ${organisationName} counts holiday:`,
		`- The leave year starts on day ${settings.leaveYearStartDay} of month ${settings.leaveYearStartMonth}.`,
		`- Someone working five days a week has ${settings.fullTimeAllowanceDays} days; others pro rata.`,
		`- Bank holidays in England and Wales ${bankHolidays}.`,
		`- At most ${settings.mostDaysCarriedOver} unused days carry into the next leave year.`
	].join('\n');
}

/** One person's holiday: the year's balance and every request, with the ids the other actions take. */
export function describePersonLeave(leave: PersonLeave): string {
	const { member, balance } = leave;
	const requests = leave.requests.map((request) => `- ${leaveRequestInWords(request)} (id: ${request.id})`);
	const warning = statutoryWarning(balance);
	return [
		`${member.fullName}'s holiday (leaveYearStart: ${balance.yearStart}).`,
		...balanceLines(balance),
		...takenLines(leave),
		...(warning === '' ? [] : [warning]),
		'Requests, earliest first:',
		...(requests.length === 0 ? ['- none'] : requests)
	].join('\n');
}

/** The requests waiting for the caller to decide. */
export function describeLeaveWaiting(waiting: WaitingLeave[]): string {
	if (waiting.length === 0) return 'Nobody’s holiday is waiting for you to decide.';
	const lines = waiting.map(({ member, request }) => {
		const asked = formatBritishDate(request.requestedAt);
		return `- ${member.fullName}: ${leaveRequestInWords(request)}, asked ${asked} (id: ${request.id})`;
	});
	return ['Holiday waiting for you to decide, earliest first:', ...lines].join('\n');
}
