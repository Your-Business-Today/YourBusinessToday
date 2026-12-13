import { describe, expect, it } from 'vitest';
import { rulesFor } from '$lib/data/taxCalculator/taxYearRules';
import { cisRefundFor } from './cisRefund';
import { deductionChoices, type DeductionChoice } from './deductionChoices';

const rules = rulesFor('2026/27');

const prototypeRefundExamples: { paid: number; workCosts: number; deductionChoice: DeductionChoice; difference: number }[] = [
	{ paid: 30000, workCosts: 3000, deductionChoice: deductionChoices.registered, difference: 2248.2 },
	{ paid: 30000, workCosts: 3000, deductionChoice: deductionChoices.unregistered, difference: 5248.2 },
	{ paid: 55000, workCosts: 8000, deductionChoice: deductionChoices.registered, difference: 2048.2 },
	{ paid: 80000, workCosts: 10000, deductionChoice: deductionChoices.registered, difference: -2088.6 },
	{ paid: 12000, workCosts: 500, deductionChoice: deductionChoices.unregistered, difference: 3600 }
];

describe('the refund check', () => {
	it.each(prototypeRefundExamples)('gives the prototype’s hand-worked answer for £$paid paid and £$workCosts of costs', (example) => {
		const estimate = cisRefundFor({ ...example, exactDeducted: null }, rules);
		expect(estimate.difference).toBeCloseTo(example.difference, 2);
	});

	it('works the £30,000 example step by step', () => {
		const estimate = cisRefundFor({ paid: 30000, workCosts: 3000, deductionChoice: deductionChoices.registered, exactDeducted: null }, rules);
		expect(estimate).toMatchObject({ profit: 27000, personalAllowance: 12570, taxableProfit: 14430, incomeTax: 2886, class4: 865.8, due: 3751.8, deducted: 6000 });
	});

	it('shows what the 30% rate ties up', () => {
		const estimate = cisRefundFor({ paid: 30000, workCosts: 3000, deductionChoice: deductionChoices.unregistered, exactDeducted: null }, rules);
		expect(estimate.tiedUpByUnregisteredRate).toBe(3000);
	});

	it('uses the exact amount taken off when the person knows it', () => {
		const estimate = cisRefundFor({ paid: 30000, workCosts: 3000, deductionChoice: deductionChoices.unsure, exactDeducted: 5000 }, rules);
		expect(estimate.difference).toBeCloseTo(1248.2, 2);
	});
});
