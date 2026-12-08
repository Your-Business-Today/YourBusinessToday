import { describe, expect, it } from 'vitest';
import { trustFactRefusals, validateTrustFact } from './trustFactRules';

const wellFormed = {
	key: 'ico_registration',
	statement: 'Registered with the ICO under number ZC253740',
	evidenceAddress: 'https://ico.org.uk/ESDWebPages/Entry/ZC253740',
	lastCheckedOn: '2026-12-08',
	lapsesOn: ''
};

describe('validateTrustFact', () => {
	it('takes a well formed fact, with no lapse date when none is given', () => {
		expect(validateTrustFact(wellFormed)).toEqual({ ...wellFormed, lapsesOn: null });
	});

	it('refuses each part that does not fit its column, rather than repairing it', () => {
		expect(validateTrustFact({ ...wellFormed, key: 'insurance_limit' })).toBe(trustFactRefusals.keyUnknown);
		expect(validateTrustFact({ ...wellFormed, statement: 'x'.repeat(401) })).toBe(trustFactRefusals.statementTooLong);
		expect(validateTrustFact({ ...wellFormed, evidenceAddress: 'http://plain' })).toBe(
			trustFactRefusals.evidenceNotAnAddress
		);
		expect(validateTrustFact({ ...wellFormed, lastCheckedOn: '8/12/2026' })).toBe(trustFactRefusals.checkedOnNotADate);
		expect(validateTrustFact({ ...wellFormed, lapsesOn: '2026-12-01' })).toBe(trustFactRefusals.lapsesBeforeChecked);
	});
});
