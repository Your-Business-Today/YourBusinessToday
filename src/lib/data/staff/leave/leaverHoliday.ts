import { bankHolidaysWorked } from './workingDays';
import type { LeaveBalance, LeaveLedger } from './leaveBalance';
import type { LeaveRequest } from './leaveRequest';

/** A leaver's holiday at their leaving date: accrued against taken, and the days owed to them, or overtaken when below 0. */
export type LeaverHoliday = { leavingDate: string; accruedDays: number; takenDays: number; owedDays: number };

const approved = 'approved';

function approvedBy(requests: LeaveRequest[], start: string, leavingDate: string): number {
	const taken = requests.filter((request) => request.standing === approved && request.firstDay >= start && request.firstDay <= leavingDate);
	return taken.reduce((total, request) => total + request.daysCounted, 0);
}

function bankHolidaysBy(ledger: LeaveLedger, start: string, leavingDate: string): number {
	const { settings, person } = ledger;
	if (!settings.areBankHolidaysIncluded) return 0;
	return bankHolidaysWorked(person.workingWeekdays, start, leavingDate);
}

/** The leaver's holiday for the leave year they leave in; null for anyone not leaving in it. */
export function leaverHolidayOf(ledger: LeaveLedger, balance: LeaveBalance): LeaverHoliday | null {
	const { leavingDate } = ledger.person;
	const { yearStart, yearEnd } = balance;
	if (leavingDate === null || leavingDate < yearStart || leavingDate > yearEnd) return null;
	const accruedDays = balance.allowanceDays + balance.carriedDays;
	const takenDays = approvedBy(ledger.requests, yearStart, leavingDate) + bankHolidaysBy(ledger, yearStart, leavingDate);
	return { leavingDate, accruedDays, takenDays, owedDays: accruedDays - takenDays };
}
