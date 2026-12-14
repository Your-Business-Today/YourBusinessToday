import { describe, expect, it } from 'vitest';
import { notVatRegistered, type VatSetup } from '$lib/data/vat/vatSetup';
import { vatWithinGross } from './costVat';
import { costVatOf, costVatRateRefusal, validateCostVatRequest } from './costVatRules';

const registered: VatSetup = { isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'standard' };

describe('the VAT within a cost', () => {
	it.each([
		[120, 20, 20],
		[105, 5, 5],
		[84.99, 20, 14.17],
		[0.01, 20, 0]
	])('finds the VAT within £%s at %s%% as £%s, to the nearest penny', (gross, percent, vat) => {
		expect(vatWithinGross(gross, percent)).toBe(vat);
	});
});

describe('the VAT a cost carries', () => {
	it.each([
		['no rate given', {}, 120, { vatRate: 'none', vatPercent: 0, vatAmount: 0 }],
		['the standard rate, worked from the amount', { vatRate: 'standard' }, 120, { vatRate: 'standard', vatPercent: 20, vatAmount: 20 }],
		['the reduced rate', { vatRate: 'reduced' }, 105, { vatRate: 'reduced', vatPercent: 5, vatAmount: 5 }],
		['the VAT the bill shows', { vatRate: 'standard', vatAmount: '19.99' }, 120, { vatRate: 'standard', vatPercent: 20, vatAmount: 19.99 }],
		['a zero rated bill', { vatRate: 'zero' }, 50, { vatRate: 'zero', vatPercent: 0, vatAmount: 0 }],
		['an exempt bill', { vatRate: 'exempt' }, 50, { vatRate: 'exempt', vatPercent: 0, vatAmount: 0 }]
	])('keeps %s', (_, fields, amount, kept) => {
		const request = validateCostVatRequest(fields);
		if (typeof request === 'string') throw new Error(request);
		expect(costVatOf(request, amount, registered)).toEqual(kept);
	});

	it.each([
		['an unknown rate', { vatRate: 'twenty' }, 120, costVatRateRefusal],
		['VAT with no rate', { vatAmount: 5 }, 120, 'vatAmount 5 was given with no vatRate: give the rate the bill charges it at.'],
		['VAT at the zero rate', { vatRate: 'zero', vatAmount: 5 }, 120, 'A cost at the zero rate carries no VAT; vatAmount 5 was given.'],
		['VAT of the whole amount', { vatRate: 'standard', vatAmount: 120 }, 120, 'vatAmount is part of the amount, so below 120; 120 was given.'],
		[
			'VAT of nothing at a charging rate',
			{ vatRate: 'standard', vatAmount: 0 },
			120,
			'vatAmount is above zero at a rate that charges VAT; leave it out to have it worked from the amount.'
		],
		['VAT to more than the penny', { vatRate: 'standard', vatAmount: 1.234 }, 120, 'vatAmount has at most 2 decimal places; 1.234 was given.']
	])('refuses %s', (_, fields, amount, refusal) => {
		const request = validateCostVatRequest(fields);
		const kept = typeof request === 'string' ? request : costVatOf(request, amount, registered);
		expect(kept).toBe(refusal);
	});

	it('keeps no VAT for books not registered, and refuses VAT given to them', () => {
		expect(costVatOf({ vatRate: null, vatAmount: null }, 120, notVatRegistered)).toEqual({ vatRate: 'none', vatPercent: 0, vatAmount: 0 });
		expect(costVatOf({ vatRate: 'none', vatAmount: null }, 120, notVatRegistered)).toEqual({ vatRate: 'none', vatPercent: 0, vatAmount: 0 });
		expect(costVatOf({ vatRate: 'standard', vatAmount: null }, 120, notVatRegistered)).toContain('the organisation is not VAT registered');
	});
});
