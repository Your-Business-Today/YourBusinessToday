import { describe, expect, it } from 'vitest';
import { privacyRecordLimits } from './privacyRecordKinds';
import { validatePrivacyRecordKinds } from './validatePrivacyRecordKinds';

const customers = { recordKind: 'customers', isKept: true, retention: 'Six years', sharedWith: 'Our accountants' };

describe('the kinds of record an organisation keeps, checked against their columns', () => {
	it('keeps the kinds as told', () => {
		expect(validatePrivacyRecordKinds([customers])).toEqual([customers]);
	});

	it('refuses a kind the notice does not know, a tick that is not yes or no, and a kind named twice', () => {
		expect(validatePrivacyRecordKinds([{ ...customers, recordKind: 'pets' }])).toContain('recordKind must be one of');
		expect(validatePrivacyRecordKinds([{ ...customers, isKept: 'yes' }])).toContain('isKept for customers');
		expect(validatePrivacyRecordKinds([customers, customers])).toContain('more than once');
	});

	it('refuses a retention longer than its column, rather than cutting it', () => {
		const tooLong = 'x'.repeat(privacyRecordLimits.longestRetention + 1);
		expect(validatePrivacyRecordKinds([{ ...customers, retention: tooLong }])).toContain('retention for customers');
	});

	it('refuses anything that is not a list of kinds', () => {
		expect(validatePrivacyRecordKinds('customers')).toContain('recordKinds is a list');
		expect(validatePrivacyRecordKinds([])).toContain('recordKinds is a list');
	});
});
