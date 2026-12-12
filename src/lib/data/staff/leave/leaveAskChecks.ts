import { leaveRefusals as refusals } from './leaveRefusals';
import { leaveBalanceFor, type LeaveLedger } from './leaveBalance';
import { leaveYearOf } from './leaveYear';
import { areBankHolidaysKnownTo, countLeaveDays } from './workingDays';
import { clashesWithStandingLeave, type LeaveDays } from './leaveRequest';

/** The days a request counts once every check passes, or why it is refused. */
export type LeaveCount = { daysCounted: number } | { refusal: string };

const roundingRoom = 1e-9;

function isOutsideEmployment(ledger: LeaveLedger, days: LeaveDays): boolean {
	const { startDate, leavingDate } = ledger.person;
	if (days.firstDay < startDate) return true;
	return leavingDate !== null && days.lastDay > leavingDate;
}

function isAcrossLeaveYears(ledger: LeaveLedger, days: LeaveDays): boolean {
	return leaveYearOf(ledger.settings, days.firstDay).start !== leaveYearOf(ledger.settings, days.lastDay).start;
}

function placementRefusal(ledger: LeaveLedger, days: LeaveDays): string | null {
	if (isOutsideEmployment(ledger, days)) return refusals.outsideEmployment;
	if (isAcrossLeaveYears(ledger, days)) return refusals.acrossLeaveYears;
	if (!areBankHolidaysKnownTo(days.lastDay)) return refusals.unknownBankHolidays;
	if (clashesWithStandingLeave(days, ledger.requests)) return refusals.overlaps;
	return null;
}

/** Counts a new request against the person's working days and what they have left that leave year. */
export function countAskedLeave(ledger: LeaveLedger, days: LeaveDays): LeaveCount {
	const placement = placementRefusal(ledger, days);
	if (placement !== null) return { refusal: placement };
	const { person } = ledger;
	const daysCounted = countLeaveDays(person.workingWeekdays, days.firstDay, days.lastDay, days.dayPart);
	if (daysCounted === 0) return { refusal: refusals.noWorkingDays };
	const balance = leaveBalanceFor(ledger, leaveYearOf(ledger.settings, days.firstDay));
	if (daysCounted > balance.leftDays + roundingRoom) return { refusal: refusals.overBalance };
	return { daysCounted };
}
