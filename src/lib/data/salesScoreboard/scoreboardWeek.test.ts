import { describe, expect, it } from 'vitest';
import { lastWholeWeekBefore } from './scoreboardWeek';

describe('the week a scoreboard reports', () => {
	it('is the Monday to Sunday before the Monday it is sent, from UK midnight to UK midnight', () => {
		const week = lastWholeWeekBefore(new Date('2026-12-07T07:15:00Z'));
		expect(week).toEqual({ monday: '2026-11-30', sunday: '2026-12-06', startsAt: '2026-11-30T00:00:00.000Z', endsAt: '2026-12-07T00:00:00.000Z' });
	});

	it('starts at midnight on a UK clock in summer, an hour before midnight UTC', () => {
		const week = lastWholeWeekBefore(new Date('2026-06-15T06:15:00Z'));
		expect(week.startsAt).toBe('2026-06-07T23:00:00.000Z');
		expect(week.endsAt).toBe('2026-06-14T23:00:00.000Z');
	});

	it('read on any other day is still the last whole week', () => {
		expect(lastWholeWeekBefore(new Date('2026-12-02T20:00:00Z')).monday).toBe('2026-11-23');
	});
});
