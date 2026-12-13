import { describe, expect, it } from 'vitest';
import { makingTaxDigitalCheckFor, qualifyingIncomeOf } from './makingTaxDigitalCheck';

const thirteenthOfDecember2026 = new Date(2026, 11, 13);

const prototypeStartDates = [
	{ taxYear: '2024/25', turnover: 62000, rent: null, verdict: 'inNow', appliesFrom: '2026-04-06' },
	{ taxYear: '2024/25', turnover: 45000, rent: null, verdict: 'notYet', appliesFrom: '2026-04-06' },
	{ taxYear: '2025/26', turnover: 25000, rent: 8000, verdict: 'from', appliesFrom: '2027-04-06' },
	{ taxYear: '2025/26', turnover: 30000, rent: null, verdict: 'notYet', appliesFrom: '2027-04-06' },
	{ taxYear: '2026/27', turnover: 25000, rent: null, verdict: 'from', appliesFrom: '2028-04-06' },
	{ taxYear: '2026/27', turnover: 18000, rent: null, verdict: 'notYet', appliesFrom: '2028-04-06' }
];

describe('Making Tax Digital start dates, the prototype’s six hand-worked cases', () => {
	it.each(prototypeStartDates)('$taxYear on £$turnover turnover and £$rent rent is $verdict from $appliesFrom', (example) => {
		const income = qualifyingIncomeOf(example);
		const check = makingTaxDigitalCheckFor(income, example.taxYear, thirteenthOfDecember2026);
		expect(check?.verdict).toBe(example.verdict);
		expect(check?.stage.appliesFrom).toBe(example.appliesFrom);
	});

	it('shows nothing before any income is typed', () => {
		expect(makingTaxDigitalCheckFor(qualifyingIncomeOf({ turnover: null, rent: null }), '2024/25', thirteenthOfDecember2026)).toBeNull();
	});
});
