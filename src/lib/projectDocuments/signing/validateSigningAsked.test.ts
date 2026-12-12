import { describe, expect, it } from 'vitest';
import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';
import { expiresOnRefusal, messageRefusal, signersRefusal, signingOrderRefusal, validateSigningAsked } from './validateSigningAsked';

const today = '2026-12-12';
const fitting = { signers: [{ name: ' Ann Lee ', email: 'Ann@Example.com' }], signingOrder: 'in_order' };

describe('a request to sign, checked against its columns at the door', () => {
	it('keeps the signers trimmed, emails in lower case, and opens 30 days when no last day is named', () => {
		expect(validateSigningAsked(fitting, 'document', today)).toEqual({
			documentId: 'document',
			signers: [{ name: 'Ann Lee', email: 'ann@example.com' }],
			signingOrder: 'in_order',
			expiresOn: '2027-01-11',
			message: null
		});
	});

	it('refuses no signers, too many, a nameless one or one with no email address', () => {
		const tooMany = Array.from({ length: limits.mostSigners + 1 }, () => fitting.signers[0]);
		expect(validateSigningAsked({ ...fitting, signers: [] }, 'document', today)).toBe(signersRefusal);
		expect(validateSigningAsked({ ...fitting, signers: tooMany }, 'document', today)).toBe(signersRefusal);
		expect(validateSigningAsked({ ...fitting, signers: [{ name: '', email: 'a@b.co' }] }, 'document', today)).toBe(signersRefusal);
		expect(validateSigningAsked({ ...fitting, signers: [{ name: 'Ann', email: 'ann' }] }, 'document', today)).toBe(signersRefusal);
	});

	it('refuses an unknown order, a last day in the past or too far ahead, and too long a note', () => {
		expect(validateSigningAsked({ ...fitting, signingOrder: 'whenever' }, 'document', today)).toBe(signingOrderRefusal);
		expect(validateSigningAsked({ ...fitting, expiresOn: '2026-12-11' }, 'document', today)).toBe(expiresOnRefusal);
		expect(validateSigningAsked({ ...fitting, expiresOn: '2028-12-12' }, 'document', today)).toBe(expiresOnRefusal);
		expect(validateSigningAsked({ ...fitting, message: 'x'.repeat(limits.longestMessage + 1) }, 'document', today)).toBe(messageRefusal);
	});
});
