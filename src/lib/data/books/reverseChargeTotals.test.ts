import { describe, expect, it } from 'vitest';
import { invoiceTotalFactsOf, reverseChargeVatOf, vatByRateFactsOf } from './invoiceVatTotals';
import { lineVatRatePercents, reverseChargePercents } from '$lib/data/vat/lineVatRates';

const groundworks = { amount: 10000, vatRate: 'reverse_standard' as const, vat: 0 };
const insulation = { amount: 2000, vatRate: 'reverse_reduced' as const, vat: 0 };
const skipHire = { amount: 300, vatRate: 'standard' as const, vat: 60 };
const wording = 'Reverse charge: VAT Act 1994 Section 55A applies. Customer to pay the VAT to HMRC.';

describe('an invoice under the construction reverse charge', () => {
	it('charges no VAT on the line, while the customer pays HMRC at the rate it names', () => {
		expect(lineVatRatePercents.reverse_standard).toBe(0);
		expect(reverseChargePercents).toEqual({ reverse_standard: 20, reverse_reduced: 5 });
	});

	it('works out the VAT the customer pays HMRC at each reverse charge rate', () => {
		expect(reverseChargeVatOf([groundworks, insulation, skipHire])).toEqual([
			{ vatRate: 'reverse_standard', net: 10000, vat: 2000 },
			{ vatRate: 'reverse_reduced', net: 2000, vat: 100 }
		]);
	});

	it("prints HMRC's wording and the customer's VAT, and a total to pay that holds none of it", () => {
		expect(vatByRateFactsOf([groundworks])).toEqual([{ label: `${wording} VAT at 20% on £10,000.00`, value: '£2,000.00' }]);
		expect(invoiceTotalFactsOf([groundworks], 10000)).toEqual([
			{ label: 'Total before VAT', value: '£10,000.00' },
			{ label: `${wording} VAT at 20% on £10,000.00`, value: '£2,000.00' },
			{ label: 'Total to pay', value: '£10,000.00' }
		]);
	});

	it('prints the VAT charged on other lines beside it', () => {
		expect(invoiceTotalFactsOf([groundworks, skipHire], 10360)).toEqual([
			{ label: 'Total before VAT', value: '£10,300.00' },
			{ label: 'VAT at 20% on £300.00', value: '£60.00' },
			{ label: `${wording} VAT at 20% on £10,000.00`, value: '£2,000.00' },
			{ label: 'Total to pay', value: '£10,360.00' }
		]);
	});
});
