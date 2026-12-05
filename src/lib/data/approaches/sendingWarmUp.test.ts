import { describe, expect, it } from 'vitest';
import { approachesPerDay } from './approachRules';
import { dailyLimitOn, isSendingLimitChoice, roomLeftToday } from './sendingWarmUp';

describe('the daily limit while the sending address warms up', () => {
	it('starts at ten a day before anything has gone, and in the first week', () => {
		expect(dailyLimitOn('2026-12-05', null)).toEqual({ limit: 10, warmUpWeek: 1 });
		expect(dailyLimitOn('2026-12-09', '2026-12-03')).toEqual({ limit: 10, warmUpWeek: 1 });
	});

	it('grows week by week from the first email sent', () => {
		expect(dailyLimitOn('2026-12-10', '2026-12-03')).toEqual({ limit: 15, warmUpWeek: 2 });
		expect(dailyLimitOn('2026-12-17', '2026-12-03')).toEqual({ limit: 20, warmUpWeek: 3 });
	});

	it('settles at the steady limit once the address is warmed up', () => {
		expect(dailyLimitOn('2026-12-24', '2026-12-03')).toEqual({ limit: approachesPerDay, warmUpWeek: null });
	});

	it('leaves no room once today has used the limit, and never less than none', () => {
		expect(roomLeftToday(10, 4)).toBe(6);
		expect(roomLeftToday(10, 12)).toBe(0);
	});

	it('knows only the two ways Send all treats the limit', () => {
		expect(isSendingLimitChoice('overridden')).toBe(true);
		expect(isSendingLimitChoice('everything')).toBe(false);
	});
});
