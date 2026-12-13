import { describe, expect, it } from 'vitest';
import { lastWeekValuationDay, nextValuationDue } from './valuationSchedule';
import { isBankHoliday } from './englandBankHolidays';
import { isoDateOf, utcDay } from './utcDays';

const Cycles = { none: '0', fortnightly: '1', fourWeekly: '2', monthly: '3', threeWeekly: '4', lastWeekOfMonth: '5' };
const anchor = '2026-09-23T00:00:00+00:00';

function due(anchorDate: string, cycle: string, lockedAt: string): string | null {
	const next = nextValuationDue(anchorDate, cycle, lockedAt);
	return next === null ? null : isoDateOf(next);
}

describe('when the next valuation was due, as the portal read it', () => {
	it('moves a monthly job on a month after a lock on its due day', () => {
		expect(due(anchor, Cycles.monthly, '2026-09-23T08:28:00+01:00')).toBe('2026-10-23');
	});

	it('takes a lock a few days early as covering the due date', () => {
		expect(due(anchor, Cycles.monthly, '2026-09-19T00:00:00Z')).toBe('2026-10-23');
	});

	it('keeps the anchor while the newest lock is more than a week before it', () => {
		expect(due(anchor, Cycles.monthly, '2026-08-24T00:00:00Z')).toBe('2026-09-23');
	});

	it('reads the anchor alone with no lock or no cycle, and nothing with no anchor', () => {
		expect(due(anchor, Cycles.monthly, '')).toBe('2026-09-23');
		expect(due(anchor, Cycles.none, '2026-09-23T00:00:00Z')).toBe('2026-09-23');
		expect(due('', Cycles.monthly, '2026-09-23T00:00:00Z')).toBeNull();
	});

	it('steps fortnightly, three weekly and four weekly cycles by their days', () => {
		expect(due(anchor, Cycles.fortnightly, '2026-09-23T00:00:00Z')).toBe('2026-10-07');
		expect(due('2026-10-12T00:00:00Z', Cycles.threeWeekly, '2026-10-17T17:39:00+01:00')).toBe('2026-11-02');
		expect(due(anchor, Cycles.fourWeekly, '2026-11-18T00:00:00Z')).toBe('2026-12-16');
	});

	it('holds a monthly step to the end of a shorter month', () => {
		expect(due('2026-01-31T00:00:00Z', Cycles.monthly, '2026-02-27T00:00:00Z')).toBe('2026-03-31');
	});
});

describe('the last week of the month', () => {
	it('is the first of the last seven days, back to the working day before', () => {
		expect(isoDateOf(lastWeekValuationDay(utcDay(2026, 9, 1)))).toBe('2026-10-23');
		expect(isoDateOf(lastWeekValuationDay(utcDay(2026, 10, 1)))).toBe('2026-11-24');
		expect(isoDateOf(lastWeekValuationDay(utcDay(2026, 7, 1)))).toBe('2026-08-25');
	});

	it('steps past the summer bank holiday', () => {
		expect(isBankHoliday(utcDay(2027, 7, 30))).toBe(true);
		expect(isoDateOf(lastWeekValuationDay(utcDay(2027, 4, 1)))).toBe('2027-05-25');
	});
});
