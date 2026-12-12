import { describe, expect, it } from 'vitest';
import { leaveBalanceFor, type LeaveLedger } from './leaveBalance';
import { countAskedLeave } from './leaveAskChecks';
import { leaveRefusals } from './leaveRefusals';
import { defaultLeaveSettings } from './leaveSettings';
import type { LeaveRequest } from './leaveRequest';

const year2027 = { start: '2027-01-01', end: '2027-12-31' };
const person = { workingWeekdays: [1, 2, 3, 4, 5], workingDaysPerWeek: 5, startDate: '2020-01-01', leavingDate: null };

function request(firstDay: string, lastDay: string, daysCounted: number, standing: LeaveRequest['standing']): LeaveRequest {
	return {
		id: firstDay,
		staffMemberId: 'p',
		firstDay,
		lastDay,
		dayPart: 'whole',
		daysCounted,
		note: '',
		requestedAt: firstDay,
		standing,
		decisionReason: '',
		decidedAt: null
	};
}

const ledger = (requests: LeaveRequest[], settings = defaultLeaveSettings): LeaveLedger => ({ settings, person, overrides: [], requests });

describe("a leave year's balance", () => {
	it('takes the bank holidays out when they are included, and the approved and waiting days', () => {
		const balance = leaveBalanceFor(
			ledger([request('2027-02-01', '2027-02-05', 5, 'approved'), request('2027-06-07', '2027-06-08', 2, 'waiting')]),
			year2027
		);
		expect(balance.allowanceDays).toBe(28);
		expect(balance.bankHolidayDays).toBe(8);
		expect(balance.leftDays).toBe(13);
	});

	it('carries over what last year left, up to the most allowed', () => {
		const settings = { ...defaultLeaveSettings, mostDaysCarriedOver: 5 };
		const lastYear = [request('2026-03-02', '2026-03-13', 10, 'approved')];
		expect(leaveBalanceFor(ledger(lastYear, settings), year2027).carriedDays).toBe(5);
	});

	it('uses a director’s own allowance and warns when it is under the statutory minimum', () => {
		const override = { leaveYearStart: '2027-01-01', allowanceDays: 20, reason: 'Agreed', setAt: '2027-01-01' };
		const balance = leaveBalanceFor({ ...ledger([]), overrides: [override] }, year2027);
		expect(balance.allowanceDays).toBe(20);
		expect(balance.isUnderStatutory).toBe(true);
	});
});

describe('asking for days off', () => {
	it('counts the days when they fit', () => {
		expect(countAskedLeave(ledger([]), { firstDay: '2027-03-15', lastDay: '2027-03-19', dayPart: 'whole' })).toEqual({ daysCounted: 5 });
	});

	it('refuses more than is left, a clash, and days before they started', () => {
		const taken = ledger([request('2027-02-01', '2027-02-26', 20, 'approved')]);
		expect(countAskedLeave(taken, { firstDay: '2027-03-01', lastDay: '2027-03-05', dayPart: 'whole' })).toEqual({
			refusal: leaveRefusals.overBalance
		});
		expect(countAskedLeave(taken, { firstDay: '2027-02-01', lastDay: '2027-02-01', dayPart: 'morning' })).toEqual({
			refusal: leaveRefusals.overlaps
		});
		expect(countAskedLeave(ledger([]), { firstDay: '2019-12-30', lastDay: '2019-12-31', dayPart: 'whole' })).toEqual({
			refusal: leaveRefusals.outsideEmployment
		});
	});

	it('refuses days that are none of their working days', () => {
		expect(countAskedLeave(ledger([]), { firstDay: '2027-03-27', lastDay: '2027-03-28', dayPart: 'whole' })).toEqual({
			refusal: leaveRefusals.noWorkingDays
		});
	});
});
