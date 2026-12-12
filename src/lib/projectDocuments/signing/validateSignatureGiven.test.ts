import { describe, expect, it } from 'vitest';
import { authorityRefusal, consentRefusal, declineReasonRefusal, signingForRefusal, validateDeclineReason, validateSignatureGiven } from './validateSignatureGiven';

const signed = { signedName: ' Jane Doe ', signedPosition: 'Director', signingFor: 'Acme Ltd', agreesToSignElectronically: 'on', isAuthorised: 'on' };

describe('validateSignatureGiven', () => {
	it('takes a signature with consent and authority, trimmed', () => {
		expect(validateSignatureGiven(signed)).toEqual({ signedName: 'Jane Doe', signedPosition: 'Director', signingFor: 'Acme Ltd' });
	});

	it('refuses a signature without consent to sign electronically', () => {
		expect(validateSignatureGiven({ ...signed, agreesToSignElectronically: undefined })).toBe(consentRefusal);
	});

	it('refuses a signature without the signer saying they are authorised', () => {
		expect(validateSignatureGiven({ ...signed, isAuthorised: undefined })).toBe(authorityRefusal);
	});

	it('refuses a party name longer than its column rather than cutting it', () => {
		expect(validateSignatureGiven({ ...signed, signingFor: 'x'.repeat(201) })).toBe(signingForRefusal);
	});
});

describe('validateDeclineReason', () => {
	it('needs a reason', () => {
		expect(validateDeclineReason('  ')).toBe(declineReasonRefusal);
		expect(validateDeclineReason('Wrong price')).toEqual({ reason: 'Wrong price' });
	});
});
