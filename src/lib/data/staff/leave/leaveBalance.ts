import type { LeaveRequest } from './leaveRequest';
import { proRataAllowance, statutoryMinimum, type LeavePerson } from './leaveAllowance';
import { bankHolidaysWorked } from './workingDays';
import { leaveYearBefore, type LeaveYear } from './leaveYear';
import type { LeaveSettings } from './leaveSettings';

/** A director's own allowance for one person in one leave year, with the reason. */
export type AllowanceOverride = { leaveYearStart: string; allowanceDays: number; reason: string; setAt: string };

/** Everything the balance of one person's leave year is worked out from; overrides newest first. */
export type LeaveLedger = { settings: LeaveSettings; person: LeavePerson; overrides: AllowanceOverride[]; requests: LeaveRequest[] };

/** One leave year's holiday, line by line, down to the days left. */
export type LeaveBalance = {
	yearStart: string;
	yearEnd: string;
	proRataDays: number;
	override: AllowanceOverride | null;
	allowanceDays: number;
	carriedDays: number;
	bankHolidayDays: number;
	approvedDays: number;
	waitingDays: number;
	leftDays: number;
	statutoryMinimumDays: number;
	isUnderStatutory: boolean;
};

const roundingRoom = 1e-9;

function daysOf(requests: LeaveRequest[], year: LeaveYear, standing: 'approved' | 'waiting'): number {
	const { start, end } = year;
	const inYear = requests.filter((request) => request.firstDay >= start && request.firstDay <= end);
	return inYear.filter((request) => request.standing === standing).reduce((total, request) => total + request.daysCounted, 0);
}

function allowanceFor(ledger: LeaveLedger, year: LeaveYear): { override: AllowanceOverride | null; days: number } {
	const { start } = year;
	const override = ledger.overrides.find((candidate) => candidate.leaveYearStart === start) ?? null;
	const days = override === null ? proRataAllowance(ledger.settings, ledger.person, year) : override.allowanceDays;
	return { override, days };
}

function bankHolidaysOnWorkingDays(person: LeavePerson, year: LeaveYear): number {
	return bankHolidaysWorked(person.workingWeekdays, year.start, year.end);
}

function bankHolidaysTaken(ledger: LeaveLedger, year: LeaveYear): number {
	const { settings, person } = ledger;
	if (!settings.areBankHolidaysIncluded) return 0;
	return bankHolidaysOnWorkingDays(person, year);
}

/** The days carried in: what was left of last year's own allowance after its approved holiday, up to the most carried over. */
function carriedInto(ledger: LeaveLedger, year: LeaveYear): number {
	const { settings } = ledger;
	const lastYear = leaveYearBefore(settings, year);
	const lastYearAllowance = allowanceFor(ledger, lastYear).days - bankHolidaysTaken(ledger, lastYear);
	const unused = lastYearAllowance - daysOf(ledger.requests, lastYear, 'approved');
	return Math.min(Math.max(unused, 0), settings.mostDaysCarriedOver);
}

function isUnderStatutory(ledger: LeaveLedger, year: LeaveYear, allowanceDays: number, minimum: number): boolean {
	const { settings, person } = ledger;
	const onTop = settings.areBankHolidaysIncluded ? 0 : bankHolidaysOnWorkingDays(person, year);
	return allowanceDays + onTop < minimum - roundingRoom;
}

/** The balance of one leave year. */
export function leaveBalanceFor(ledger: LeaveLedger, year: LeaveYear): LeaveBalance {
	const allowance = allowanceFor(ledger, year);
	const carriedDays = carriedInto(ledger, year);
	const bankHolidayDays = bankHolidaysTaken(ledger, year);
	const approvedDays = daysOf(ledger.requests, year, 'approved');
	const waitingDays = daysOf(ledger.requests, year, 'waiting');
	const statutoryMinimumDays = statutoryMinimum(ledger.person, year);
	return {
		yearStart: year.start,
		yearEnd: year.end,
		proRataDays: proRataAllowance(ledger.settings, ledger.person, year),
		override: allowance.override,
		allowanceDays: allowance.days,
		carriedDays,
		bankHolidayDays,
		approvedDays,
		waitingDays,
		leftDays: allowance.days + carriedDays - bankHolidayDays - approvedDays - waitingDays,
		statutoryMinimumDays,
		isUnderStatutory: isUnderStatutory(ledger, year, allowance.days, statutoryMinimumDays)
	};
}
