import { describe, expect, it } from 'vitest';
import { describeBilledAzureCost } from './describeBilledAzureCost';

const reading = { month: '2026-11', isMonthSoFar: false, cost: 1300, monthlyFee: 2500, percentOfFee: 52, isHalfOrMore: true, hasCostCentre: true };

describe('the Billing tab’s Azure cost in words', () => {
	it('names the month, the cost and its share of the fee', () => {
		expect(describeBilledAzureCost(reading)).toEqual({
			headline: 'Azure running cost, November 2026: £1,300.00',
			detail: '£2,500.00 a month charged; Azure is 52% of the fee.'
		});
	});

	it('says how to see it when the schedule keeps no cost centre', () => {
		expect(describeBilledAzureCost({ ...reading, hasCostCentre: false }).detail).toContain('cost centre');
	});
});
