import { describe, expect, it } from 'vitest';
import {
	describeVatSetup,
	registeredRefusal,
	registeredWithoutNumberRefusal,
	validateVatSetup,
	vatNumberRefusal,
	vatRateRefusal
} from './vatSetup';

const registered = { isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'standard' };

describe("an organisation's VAT setup, checked where it enters", () => {
	it('takes a registered organisation with its number and rate, as given', () => {
		expect(validateVatSetup(registered)).toEqual(registered);
		expect(validateVatSetup({ ...registered, vatNumber: 'GB123456789012' })).toEqual({ ...registered, vatNumber: 'GB123456789012' });
	});

	it('takes an organisation that is not registered, with no number', () => {
		expect(validateVatSetup({ isVatRegistered: false, defaultVatRate: 'zero' })).toEqual({ isVatRegistered: false, vatNumber: '', defaultVatRate: 'zero' });
	});

	it('refuses a registered organisation with no number', () => {
		expect(validateVatSetup({ ...registered, vatNumber: '' })).toBe(registeredWithoutNumberRefusal);
	});

	it('refuses a number HMRC would not issue, rather than tidying it', () => {
		expect(validateVatSetup({ ...registered, vatNumber: 'GB 123 4567 89' })).toBe(vatNumberRefusal);
		expect(validateVatSetup({ ...registered, vatNumber: '123456789' })).toBe(vatNumberRefusal);
		expect(validateVatSetup({ ...registered, vatNumber: 'GB12345678' })).toBe(vatNumberRefusal);
	});

	it('refuses a rate it does not know and a registration that is not true or false', () => {
		expect(validateVatSetup({ ...registered, defaultVatRate: '20' })).toBe(vatRateRefusal);
		expect(validateVatSetup({ ...registered, isVatRegistered: 'yes' })).toBe(registeredRefusal);
	});

	it('says how the organisation stands in one line', () => {
		expect(describeVatSetup({ isVatRegistered: false, vatNumber: '', defaultVatRate: 'standard' })).toBe('Not VAT registered: its invoices carry no VAT.');
		expect(describeVatSetup({ isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'reduced' })).toBe(
			'VAT registered, number GB123456789; lines start at the reduced rate, 5%.'
		);
	});
});
