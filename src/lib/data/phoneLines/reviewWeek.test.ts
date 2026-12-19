import { describe, expect, it } from 'vitest';
import { earliestKeptMonday, lastFullWeek, neighbouringWeeks, reviewWeekOf, weekRefusal } from './reviewWeek';

describe('reviewWeekOf', () => {
	it('runs Monday to Sunday on the UK clock, in winter at UTC midnight', () => {
		expect(reviewWeekOf('2026-12-02')).toEqual({ monday: '2026-11-30', sunday: '2026-12-06', from: '2026-11-30T00:00:00.000Z', to: '2026-12-07T00:00:00.000Z' });
	});

	it('starts an hour before UTC midnight in summer time', () => {
		expect(reviewWeekOf('2026-06-14').from).toBe('2026-06-07T23:00:00.000Z');
	});
});

describe('the weeks a review is kept for', () => {
	it('reviews on a Monday the full week before it', () => {
		expect(lastFullWeek('2026-12-07').monday).toBe('2026-11-30');
		expect(lastFullWeek('2026-12-13').monday).toBe('2026-11-30');
	});

	it('keeps a week while its Monday is no more than a year old', () => {
		expect(earliestKeptMonday('2026-12-19')).toBe('2025-12-22');
		expect(weekRefusal('2025-12-22', '2026-12-19')).toBeNull();
		expect(weekRefusal('2025-12-21', '2026-12-19')).toContain('kept for 365 days');
	});

	it('refuses a week not over yet, and anything that is not a date', () => {
		expect(weekRefusal('2026-12-14', '2026-12-19')).toContain('not over yet');
		expect(weekRefusal('30/11/2026', '2026-12-19')).toContain('such as 2026-11-30');
		expect(weekRefusal('2026-11-30', '2026-12-19')).toBeNull();
	});

	it('offers the weeks either side only while each has a review', () => {
		expect(neighbouringWeeks(reviewWeekOf('2026-12-07'), '2026-12-19')).toEqual({ earlier: '2026-11-30', later: null });
	});
});
