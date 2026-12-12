import { describe, expect, it } from 'vitest';
import type { LeadQuoteLine } from '$lib/data/leadQuoteRules';
import { noVatCharged } from '$lib/data/vat/lineVatChoice';
import { quoteFeeWords } from './quoteFeeWords';
import { feeOfPrice } from './quoteLinePrice';
import { draftOfQuoteLine, quoteLineInputOf } from './quoteLineDraft';
import { quoteTotalFactsOf } from './quoteTotalFacts';

const price = { quantity: 2, unitPrice: 300, discountPercent: 10, incomeAccountId: 'sales', costCentreId: null };
const support: LeadQuoteLine = { name: 'Support', delivers: '', timing: '', feeBasis: 'monthly', feeAmount: 540, feeNote: '', price, vatRate: 'standard', vatPercent: 20 };
const setUp: LeadQuoteLine = { ...support, name: 'Set-up', feeBasis: 'fixed', feeAmount: 2500, price: null };

describe('a quote line priced from its figures', () => {
	it('comes to the quantity times the unit price, less the discount, to the nearest penny', () => {
		expect(feeOfPrice(price)).toBe(540);
		expect(feeOfPrice({ ...price, quantity: 1.5, unitPrice: 33.33, discountPercent: 12.5 })).toBe(43.75);
	});

	it('reads as its figures, its fee on its basis and its VAT', () => {
		expect(quoteFeeWords(support)).toBe('2 × £300.00 less 10%: £540.00 a month, plus VAT at 20%');
		expect(quoteFeeWords({ ...support, feeAmount: null, feeNote: 'Priced before it starts' })).toBe('Priced before it starts');
	});

	it('is carried forward to the form as typed, and back to the command with its blanks left out', () => {
		const draft = draftOfQuoteLine(setUp);
		expect(draft).toMatchObject({ quantity: '1', unitPrice: '2500', discountPercent: '' });
		expect(quoteLineInputOf(draft, noVatCharged)).toEqual({ name: 'Set-up', feeBasis: 'fixed', quantity: '1', unitPrice: '2500' });
	});
});

describe('the totals a quote prints', () => {
	it('gives each basis it has lines on, before VAT, its VAT and in all', () => {
		expect(quoteTotalFactsOf([setUp, support])).toEqual([
			{ label: 'To build', value: '£2,500.00 plus VAT £500.00, £3,000.00 in all' },
			{ label: 'Each month', value: '£540.00 plus VAT £108.00, £648.00 in all' }
		]);
	});

	it('gives the total alone when no line charges VAT', () => {
		expect(quoteTotalFactsOf([{ ...setUp, vatRate: 'none', vatPercent: 0 }])).toEqual([{ label: 'To build', value: '£2,500.00' }]);
	});
});
