import { describe, expect, it } from 'vitest';
import { chargedVatOf, lineVatRateRefusal } from './chargedVat';
import { notVatRegistered } from './vatSetup';

const registered = { isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'reduced' as const };

describe('the VAT a line is charged', () => {
	it("takes a registered organisation's default when the line names none, and keeps the percentage of the day", () => {
		expect(chargedVatOf('Line 1', null, registered)).toEqual({ vatRate: 'reduced', vatPercent: 5 });
		expect(chargedVatOf('Line 1', 'standard', registered)).toEqual({ vatRate: 'standard', vatPercent: 20 });
		expect(chargedVatOf('Line 1', 'none', registered)).toEqual({ vatRate: 'none', vatPercent: 0 });
	});

	it('charges nothing for an organisation not registered, and refuses a rate on its lines', () => {
		expect(chargedVatOf('Line 1', null, notVatRegistered)).toEqual({ vatRate: 'none', vatPercent: 0 });
		expect(chargedVatOf('Line 2', 'zero', notVatRegistered)).toContain('Line 2 carries no VAT');
	});

	it('names the rates it knows when given one it does not', () => {
		expect(lineVatRateRefusal('Line 1', 'standard')).toBeNull();
		expect(lineVatRateRefusal('Line 1', undefined)).toBeNull();
		expect(lineVatRateRefusal('Line 1', 20)).toContain('Line 1 vatRate is one of');
	});
});
