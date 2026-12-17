import { describe, expect, it } from 'vitest';
import { firstTermsRefusals } from '$lib/data/leadFirstTerms/firstTermsAcceptanceRules';
import { openingRefusals, validateOpening } from './openingRules';

const named = { acceptedName: 'Sam Carter', acceptedRole: 'Director' };

describe('validateOpening', () => {
	it('takes a Companies House number of eight letters or digits, with the name and role of whoever accepts', () => {
		expect(validateOpening({ companyNumber: 'SC123456', ...named })).toEqual({ companyNumber: 'SC123456', ...named });
	});

	it('refuses an opening with no company chosen, or a number Companies House never gives, rather than changing it to fit', () => {
		expect(validateOpening(named)).toBe(openingRefusals.companyNumberMissing);
		expect(validateOpening({ companyNumber: '1234567', ...named })).toBe(openingRefusals.companyNumberShape);
		expect(validateOpening({ companyNumber: 'sc123456', ...named })).toBe(openingRefusals.companyNumberShape);
	});

	it('refuses an acceptance with no name, as a lead acceptance is refused', () => {
		expect(validateOpening({ companyNumber: '01234567', acceptedRole: 'Director' })).toBe(firstTermsRefusals.nameMissing);
	});
});
