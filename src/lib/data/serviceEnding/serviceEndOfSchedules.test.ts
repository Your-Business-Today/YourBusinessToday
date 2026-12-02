import { describe, expect, it } from 'vitest';
import { lastInvoiceDateOf, serviceEndOf } from './serviceEndOfSchedules';

const monthlyFees = { frequency: 'monthly' as const, nextInvoiceDate: '2026-12-01', endsOn: '2027-02-28' };
const yearlyLicence = { frequency: 'yearly' as const, nextInvoiceDate: '2027-06-01', endsOn: '2027-01-31' };

describe("when a client's service ends", () => {
	it('is the latest last date once every schedule billing it has one', () => {
		expect(serviceEndOf([monthlyFees, yearlyLicence])).toBe('2027-02-28');
	});

	it('is not yet while any schedule runs on with no last date', () => {
		expect(serviceEndOf([monthlyFees, { ...yearlyLicence, endsOn: null }])).toBeNull();
	});

	it('is not at all for an organisation billed by no schedule', () => {
		expect(serviceEndOf([])).toBeNull();
	});
});

describe('the last invoice the schedules raise', () => {
	it('is the last invoice date on or before each last date, the latest of them', () => {
		expect(lastInvoiceDateOf([monthlyFees, yearlyLicence], '2027-02-28')).toBe('2027-02-01');
	});

	it('is the end date itself when no schedule raises another', () => {
		expect(lastInvoiceDateOf([yearlyLicence], '2027-01-31')).toBe('2027-01-31');
	});
});
