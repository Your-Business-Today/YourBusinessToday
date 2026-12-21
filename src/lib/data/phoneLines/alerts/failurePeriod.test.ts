import { describe, expect, it } from 'vitest';
import { failurePeriodOf } from './failurePeriod';

const today = '2026-12-21';

describe('the days a failure summary covers', () => {
	it('is the last thirty days, today among them, when none are asked for', () => {
		expect(failurePeriodOf(null, null, today)).toEqual({
			firstDay: '2026-11-22',
			lastDay: '2026-12-21',
			from: '2026-11-22T00:00:00.000Z',
			to: '2026-12-22T00:00:00.000Z'
		});
	});

	it('takes the days asked for, on the UK clock', () => {
		expect(failurePeriodOf('2026-09-14', '2026-12-15', today)).toMatchObject({ from: '2026-09-13T23:00:00.000Z', to: '2026-12-16T00:00:00.000Z' });
	});

	it.each([
		['a day that is not a date', 'yesterday', null, 'The first and last days are dates, such as 2026-11-01.'],
		['a last day before the first', '2026-12-10', '2026-12-01', 'The last day cannot come before the first.'],
		['a day no longer kept', '2025-01-01', null, 'Calls are kept for 365 days: the earliest day kept is 2025-12-21.']
	])('refuses %s', (_, firstDay, lastDay, refusal) => {
		expect(failurePeriodOf(firstDay, lastDay, today)).toBe(refusal);
	});
});
