import { describe, expect, it } from 'vitest';
import { feedDaysOf, firstFeedDayOf } from './bankFeedWindow';

describe('the days a night brings in', () => {
	it('runs from the day the feed starts to yesterday on its first night', () => {
		expect(feedDaysOf({ startsOn: '2026-12-05', broughtInTo: null, today: '2026-12-06' })).toEqual({ from: '2026-12-05', to: '2026-12-05' });
	});

	it('reads the last five days again, so a payment settled late still comes in', () => {
		expect(feedDaysOf({ startsOn: '2026-11-01', broughtInTo: '2026-12-05', today: '2026-12-07' })).toEqual({ from: '2026-11-30', to: '2026-12-06' });
	});

	it('never reaches back before the day the feed starts', () => {
		expect(feedDaysOf({ startsOn: '2026-12-04', broughtInTo: '2026-12-05', today: '2026-12-07' })).toEqual({ from: '2026-12-04', to: '2026-12-06' });
	});

	it('brings nothing in on the day the feed is connected', () => {
		expect(feedDaysOf({ startsOn: '2026-12-05', broughtInTo: null, today: '2026-12-05' })).toBeNull();
	});
});

describe('the first day a new feed brings in', () => {
	it('is the day after the last line the books already hold, so an uploaded statement is not brought in twice', () => {
		expect(firstFeedDayOf('2026-12-04', '2026-12-05')).toBe('2026-12-05');
	});

	it('is ninety days back when the books hold no line yet', () => {
		expect(firstFeedDayOf(null, '2026-12-05')).toBe('2026-09-06');
	});
});
