import { describe, expect, it } from 'vitest';
import { corporationTaxDatesFor } from './corporationTaxDates';

describe('the Corporation Tax deadlines of an accounting period', () => {
	it('pays 9 months and 1 day after a year ending 31 March, and files 12 months after', () => {
		expect(corporationTaxDatesFor('2026-03-31')).toEqual({ periodEndsOn: '2026-03-31', paymentDueOn: '2027-01-01', returnDueOn: '2027-03-31' });
	});

	it('pays on the first of the tenth month for a year ending on the last of a short month', () => {
		expect(corporationTaxDatesFor('2026-06-30').paymentDueOn).toBe('2027-04-01');
	});

	it('pays on the day after the same date for a year ending mid-month', () => {
		expect(corporationTaxDatesFor('2026-06-15').paymentDueOn).toBe('2027-03-16');
	});

	it('files on 28 February for a period ending on 29 February', () => {
		expect(corporationTaxDatesFor('2028-02-29').returnDueOn).toBe('2029-02-28');
	});
});
