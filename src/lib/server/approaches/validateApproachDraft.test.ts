import { describe, expect, it } from 'vitest';
import { approachLimits } from '$lib/data/approaches/approachRules';
import { readApproachWording } from './validateApproachDraft';

const body = 'Hi Faye,\n\nYou run weddings.\n\nForty staff.';
const paragraphFindings = ['none', 'what_they_do', 'the_numbers'];

describe('reading an approach draft', () => {
	it('keeps the wording, the number in register form and the finding behind each paragraph', () => {
		expect(readApproachWording('1234567', { subject: 'Your quotes', body, paragraphFindings })).toEqual({
			companyNumber: '01234567',
			subject: 'Your quotes',
			body,
			paragraphFindings
		});
	});

	it('refuses an empty subject or body', () => {
		expect(readApproachWording('01234567', { subject: '', body, paragraphFindings })).toContain('subject is needed');
		expect(readApproachWording('01234567', { subject: 'Your quotes', body: '', paragraphFindings })).toContain('body is needed');
	});

	it('refuses a body over its limit', () => {
		const longBody = 'a'.repeat(approachLimits.longestBody + 1);
		expect(readApproachWording('01234567', { subject: 'Your quotes', body: longBody, paragraphFindings })).toContain(`at most ${approachLimits.longestBody}`);
	});

	it('refuses an email that does not say which finding shaped each paragraph', () => {
		expect(readApproachWording('01234567', { subject: 'Your quotes', body, paragraphFindings: [] })).toContain('the body has 3');
	});
});
