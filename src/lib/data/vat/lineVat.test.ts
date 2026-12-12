import { describe, expect, it } from 'vitest';
import { totalsWithVat, vatOnNet, withVat } from './lineVat';

describe('the one rule for VAT on a line and on an invoice', () => {
	it('works the VAT on each line to the nearest penny', () => {
		expect(vatOnNet(100, 20)).toBe(20);
		expect(vatOnNet(0.63, 20)).toBe(0.13);
		expect(vatOnNet(1.05, 5)).toBe(0.05);
		expect(vatOnNet(250, 0)).toBe(0);
	});

	it('takes VAT off with a line that takes money off', () => {
		expect(withVat(-100, 20)).toEqual({ net: -100, vat: -20, gross: -120 });
	});

	it("adds the lines' net, VAT and gross into the invoice's totals", () => {
		const totals = totalsWithVat([withVat(1000, 20), withVat(20.5, 20), withVat(80, 0)]);
		expect(totals).toEqual({ net: 1100.5, vat: 204.1, gross: 1304.6 });
	});
});
