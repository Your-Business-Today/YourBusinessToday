import { describe, expect, it } from 'vitest';
import { leaveBalanceFor, type LeaveLedger } from './leaveBalance';
import { leaverHolidayOf } from './leaverHoliday';
import { takenAndBooked } from './leaveTaken';
import { defaultLeaveSettings } from './leaveSettings';
import type { LeaveRequest } from './leaveRequest';

const year2027 = { start: '2027-01-01', end: '2027-12-31' };
const settings = { ...defaultLeaveSettings, areBankHolidaysIncluded: false };

function approved(firstDay: string, daysCounted: number): LeaveRequest {
	const days = { firstDay, lastDay: firstDay, dayPart: 'whole' as const };
	return {
		...days,
		id: firstDay,
		staffMemberId: 'p',
		daysCounted,
		note: '',
		requestedAt: '',
		standing: 'approved',
		decisionReason: '',
		decidedAt: null
	};
}

function ledgerOf(leavingDate: string | null, requests: LeaveRequest[]): LeaveLedger {
	const person = { workingWeekdays: [1, 2, 3, 4, 5], workingDaysPerWeek: 5, startDate: '2020-01-01', leavingDate };
	return { settings, person, overrides: [], requests };
}

describe('the holiday taken, booked and owed', () => {
	it('splits approved holiday at today into taken and booked', () => {
		const requests = [approved('2027-02-01', 5), approved('2027-08-02', 3)];
		expect(takenAndBooked(requests, year2027, '2027-06-30')).toEqual({ takenDays: 5, bookedDays: 3 });
	});

	it('owes a leaver the days accrued to their leaving date that they have not taken', () => {
		const ledger = ledgerOf('2027-06-30', [approved('2027-02-01', 5)]);
		const leaver = leaverHolidayOf(ledger, leaveBalanceFor(ledger, year2027));
		expect(leaver).toEqual({ leavingDate: '2027-06-30', accruedDays: 14, takenDays: 5, owedDays: 9 });
	});

	it('says a leaver has overtaken when they took more than they accrued', () => {
		const ledger = ledgerOf('2027-03-31', [approved('2027-02-01', 10)]);
		expect(leaverHolidayOf(ledger, leaveBalanceFor(ledger, year2027))?.owedDays).toBe(-3);
	});

	it('has nothing to say of someone not leaving that year', () => {
		const ledger = ledgerOf(null, []);
		expect(leaverHolidayOf(ledger, leaveBalanceFor(ledger, year2027))).toBeNull();
	});
});
