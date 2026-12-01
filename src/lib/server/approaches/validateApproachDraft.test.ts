import { describe, expect, it } from 'vitest';
import { approachLimits } from '$lib/data/approaches/approachRules';
import { readApproachWording } from './validateApproachDraft';

describe('an approach a Claude drafts', () => {
	it('keeps the wording with the company number in its register form', () => {
		expect(readApproachWording('1234567', 'Your quotes', 'Hello.')).toEqual({ companyNumber: '01234567', subject: 'Your quotes', body: 'Hello.' });
	});

	it('refuses an empty subject or body, naming the field', () => {
		expect(readApproachWording('01234567', '', 'Hello.')).toContain('subject is needed');
		expect(readApproachWording('01234567', 'Your quotes', '')).toContain('body is needed');
	});

	it('refuses words longer than the column holds rather than cutting them', () => {
		const longBody = 'a'.repeat(approachLimits.longestBody + 1);
		expect(readApproachWording('01234567', 'Your quotes', longBody)).toContain(`at most ${approachLimits.longestBody}`);
	});
});
