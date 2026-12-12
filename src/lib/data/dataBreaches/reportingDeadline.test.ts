import { describe, expect, it } from 'vitest';
import { hoursToTell, reportDueAt, timeLeftToReport } from './reportingDeadline';

const foundAt = '2026-12-10T09:00:00.000Z';

describe('the 72 hours for telling the ICO', () => {
	it('run out 72 hours after the breach was found', () => {
		expect(reportDueAt(foundAt)).toBe('2026-12-13T09:00:00.000Z');
	});

	it('count down in hours and minutes, and go overdue once they run out', () => {
		expect(timeLeftToReport(foundAt, new Date('2026-12-10T09:01:00.000Z'))).toEqual({ isOverdue: false, hours: 71, minutes: 59 });
		expect(timeLeftToReport(foundAt, new Date('2026-12-13T09:00:00.000Z'))).toEqual({ isOverdue: false, hours: 0, minutes: 0 });
		expect(timeLeftToReport(foundAt, new Date('2026-12-13T10:30:00.000Z'))).toEqual({ isOverdue: true, hours: 1, minutes: 30 });
	});

	it('are 72 real hours across the clocks going back', () => {
		expect(reportDueAt('2026-10-24T12:00:00.000Z')).toBe('2026-10-27T12:00:00.000Z');
	});

	it('say how many whole hours after finding it the ICO was told', () => {
		expect(hoursToTell(foundAt, '2026-12-12T08:59:00.000Z')).toBe(47);
	});
});
