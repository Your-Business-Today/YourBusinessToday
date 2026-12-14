import { describe, expect, it } from 'vitest';
import { lastEndedQuarter, validateVatPeriod, vatPeriodFilingRefusal } from './vatPeriod';

const quarter = { start: '2026-10-01', end: '2026-12-31' };

describe('a VAT period', () => {
	it('is two real days, the first no later than the last', () => {
		expect(validateVatPeriod(quarter.start, quarter.end)).toEqual(quarter);
		expect(validateVatPeriod('2026-13-01', quarter.end)).toContain('periodStart');
		expect(validateVatPeriod(quarter.start, 'end of year')).toContain('periodEnd');
		expect(validateVatPeriod(quarter.end, quarter.start)).toContain('is after');
	});

	it('is no longer than a year', () => {
		expect(validateVatPeriod('2026-01-01', '2026-12-31')).toEqual({ start: '2026-01-01', end: '2026-12-31' });
		expect(validateVatPeriod('2026-01-01', '2027-01-01')).toContain('no later than 2026-12-31');
	});

	it('is marked filed only once its last day has passed', () => {
		expect(vatPeriodFilingRefusal(quarter, '2026-12-31')).toContain('from the day after');
		expect(vatPeriodFilingRefusal(quarter, '2027-01-01')).toBeNull();
	});

	it('is the last calendar quarter that has ended, when none is asked for', () => {
		expect(lastEndedQuarter('2026-12-14')).toEqual({ start: '2026-07-01', end: '2026-09-30' });
		expect(lastEndedQuarter('2026-02-03')).toEqual({ start: '2025-10-01', end: '2025-12-31' });
		expect(lastEndedQuarter('2026-10-01')).toEqual({ start: '2026-07-01', end: '2026-09-30' });
	});
});
