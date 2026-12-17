import { describe, expect, it } from 'vitest';
import { limitAtPace, validateDailyPace } from './sendingPace';

describe('the pace of the hourly sending', () => {
	it.each([
		['no pace', null, 25, 25],
		['a pace below the limit', 5, 25, 5],
		['a pace above a warming up limit', 20, 10, 10]
	])('keeps to %s', (_case, dailyPace, limit, expected) => {
		expect(limitAtPace(limit, dailyPace)).toBe(expected);
	});

	it.each([
		['', { dailyPace: null }],
		[' 5 ', { dailyPace: 5 }],
		['25', { dailyPace: 25 }]
	])('reads "%s"', (asked, expected) => {
		expect(validateDailyPace(asked)).toEqual(expected);
	});

	it.each(['0', '26', '2.5', 'five'])('refuses "%s"', (asked) => {
		expect(validateDailyPace(asked)).toContain('whole number');
	});
});
