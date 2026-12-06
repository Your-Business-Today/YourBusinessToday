import { describe, expect, it } from 'vitest';
import { formDataOf } from '$lib/tests/formDataOf';
import { currentTermsVersion } from '$lib/data/termsVersion';
import { acceptanceProblems, problemWithAcceptance } from './readAcceptanceForm';

describe('problemWithAcceptance', () => {
	it('takes a ticked box for the terms in force', () => {
		const form = formDataOf({ hasAgreed: 'on', termsVersion: currentTermsVersion });
		expect(problemWithAcceptance(form)).toBeNull();
	});

	it('refuses an acceptance whose box was not ticked', () => {
		const form = formDataOf({ termsVersion: currentTermsVersion });
		expect(problemWithAcceptance(form)).toBe(acceptanceProblems.notAgreed);
	});

	it('refuses an acceptance of a version that is no longer in force', () => {
		const form = formDataOf({ hasAgreed: 'on', termsVersion: '2026-11-13' });
		expect(problemWithAcceptance(form)).toBe(acceptanceProblems.versionChanged);
	});
});
