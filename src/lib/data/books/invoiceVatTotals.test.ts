import { describe, expect, it } from 'vitest';
import { invoiceTotalFactsOf, vatByRateFactsOf, vatByRateOf } from './invoiceVatTotals';

const standard = { amount: 1000, vatRate: 'standard' as const, vat: 200 };
const reduced = { amount: 100, vatRate: 'reduced' as const, vat: 5 };
const exempt = { amount: 50, vatRate: 'exempt' as const, vat: 0 };
const uncharged = { amount: 10, vatRate: 'none' as const, vat: 0 };

describe('the VAT an invoice charges at each rate', () => {
	it('groups the lines by rate, in the order of the rates, leaving out a line that carries no VAT', () => {
		expect(vatByRateOf([reduced, standard, standard, uncharged])).toEqual([
			{ vatRate: 'standard', net: 2000, vat: 400 },
			{ vatRate: 'reduced', net: 100, vat: 5 }
		]);
	});

	it('states each rate on what it is charged on, and the VAT in all when there is more than one', () => {
		expect(vatByRateFactsOf([standard])).toEqual([{ label: 'VAT at 20% on £1,000.00', value: '£200.00' }]);
		expect(vatByRateFactsOf([standard, exempt])).toEqual([
			{ label: 'VAT at 20% on £1,000.00', value: '£200.00' },
			{ label: 'Exempt from VAT on £50.00', value: '£0.00' },
			{ label: 'VAT in all', value: '£200.00' }
		]);
		expect(vatByRateFactsOf([uncharged])).toEqual([]);
	});
});

describe('the totals beneath an invoice', () => {
	it('is the total alone on an invoice that charges no VAT', () => {
		expect(invoiceTotalFactsOf([uncharged], 10)).toEqual([{ label: 'Total', value: '£10.00' }]);
	});

	it('is the total before VAT, the VAT at each rate and the total with VAT on one that does', () => {
		expect(invoiceTotalFactsOf([standard, reduced], 1305)).toEqual([
			{ label: 'Total before VAT', value: '£1,100.00' },
			{ label: 'VAT at 20% on £1,000.00', value: '£200.00' },
			{ label: 'VAT at 5% on £100.00', value: '£5.00' },
			{ label: 'VAT in all', value: '£205.00' },
			{ label: 'Total with VAT', value: '£1,305.00' }
		]);
	});
});
