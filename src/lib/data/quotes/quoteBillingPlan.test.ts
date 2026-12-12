import { describe, expect, it } from 'vitest';
import type { LeadQuoteLine } from '$lib/data/leadQuoteRules';
import { isAnythingRaised, quoteBillingPlanOf } from './quoteBillingPlan';
import { firstScheduleDate, quoteScheduleTitle } from './quoteScheduleSettings';

const price = { quantity: 2, unitPrice: 300, discountPercent: 0, incomeAccountId: 'sales', costCentreId: 'portals' };
const lineOf = (name: string, change: Partial<LeadQuoteLine>): LeadQuoteLine => ({
	name,
	delivers: '',
	timing: '',
	feeBasis: 'fixed',
	feeAmount: 600,
	feeNote: '',
	price,
	vatRate: 'standard',
	vatPercent: 20,
	...change
});

const setUp = lineOf('Set-up', {});
const support = lineOf('Support', { feeBasis: 'monthly', price: { ...price, discountPercent: 10 } });
const dayRate = lineOf('Extra days', { feeBasis: 'daily' });
const training = lineOf('Training', { price: null, feeAmount: null, feeNote: 'Priced before it starts' });

describe('what an accepted quote raises', () => {
	it('drafts the one-off lines as an invoice and sets up a schedule for the monthly ones', () => {
		const plan = quoteBillingPlanOf([setUp, support, dayRate, training], null);
		expect(plan.invoiceLines).toEqual([{ description: 'Set-up', quantity: 2, unitPrice: 300, incomeAccountId: 'sales', costCentreId: 'portals', vatRate: 'standard' }]);
		expect(plan.schedules).toEqual([
			{ frequency: 'monthly', lines: [expect.objectContaining({ description: 'Support (2 × £300.00 less 10%)', quantity: 1, unitPrice: 540 })] }
		]);
		expect(plan.notRaised).toEqual(['Extra days', 'Training']);
		expect(isAnythingRaised(plan)).toBe(true);
	});

	it('raises nothing while a priced line names no income account, unless one is given for it', () => {
		const unaccounted = lineOf('Set-up', { price: { ...price, incomeAccountId: null } });
		expect(quoteBillingPlanOf([unaccounted], null)).toMatchObject({ invoiceLines: [], needingAccount: ['Set-up'] });
		expect(quoteBillingPlanOf([unaccounted], 'other sales').invoiceLines).toEqual([expect.objectContaining({ incomeAccountId: 'other sales' })]);
	});

	it('raises nothing from day rates and stages not priced alone', () => {
		expect(isAnythingRaised(quoteBillingPlanOf([dayRate, training], null))).toBe(false);
	});
});

describe('a schedule set up from a quote', () => {
	it('starts today, or on the first of next month once today is past the 28th', () => {
		expect(firstScheduleDate('2026-12-12')).toBe('2026-12-12');
		expect(firstScheduleDate('2026-12-30')).toBe('2027-01-01');
	});

	it('is named for the quote, its version and its period, or the version alone when that is too long', () => {
		expect(quoteScheduleTitle('Portal support', 2, 'monthly')).toBe('Portal support (v2, monthly)');
		expect(quoteScheduleTitle('x'.repeat(115), 2, 'monthly')).toBe('Quote v2 (monthly)');
	});
});
