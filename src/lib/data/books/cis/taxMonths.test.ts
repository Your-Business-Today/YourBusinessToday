import { describe, expect, it } from 'vitest';
import { describeTaxMonth, taxMonthDaysOf, taxMonthOf, taxMonthRefusal } from './taxMonths';

describe('the tax month a day falls in', () => {
	it.each([
		['2026-12-05', '2026-12'],
		['2026-12-06', '2027-01'],
		['2027-01-05', '2027-01'],
		['2026-04-06', '2026-05']
	])('puts %s in the tax month ending %s', (day, taxMonth) => {
		expect(taxMonthOf(day)).toBe(taxMonth);
	});

	it('runs from the 6th of the month before to the 5th, across the new year too', () => {
		expect(taxMonthDaysOf('2027-01')).toEqual({ startsOn: '2026-12-06', endsOn: '2027-01-05' });
		expect(describeTaxMonth('2026-05')).toBe('6 Apr 2026 to 5 May 2026');
	});

	it('refuses a tax month not written as its year and month', () => {
		expect(taxMonthRefusal('taxMonth', '2027-13')).toContain('written as 2027-01');
		expect(taxMonthRefusal('taxMonth', '2027-01')).toBeNull();
	});
});
