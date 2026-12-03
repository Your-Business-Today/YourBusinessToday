import { describe, expect, it } from 'vitest';
import { validateNewsletterIssue } from './validateNewsletterIssue';
import { newsletterIssueLimits } from './newsletterIssueRules';

const wording = { subject: 'This week', previewText: 'Three things', body: 'Hello.' };

describe('checking an issue against its columns before it is kept', () => {
	it('takes words that fit', () => {
		expect(validateNewsletterIssue(wording)).toEqual(wording);
	});

	it('refuses a missing subject or body, naming the field', () => {
		expect(validateNewsletterIssue({ ...wording, subject: '' })).toContain('subject');
		expect(validateNewsletterIssue({ ...wording, body: '' })).toContain('body');
	});

	it('refuses anything longer than its column, never cutting it short', () => {
		const tooLong = (limit: number) => 'a'.repeat(limit + 1);
		expect(validateNewsletterIssue({ ...wording, subject: tooLong(newsletterIssueLimits.longestSubject) })).toContain(`${newsletterIssueLimits.longestSubject}`);
		expect(validateNewsletterIssue({ ...wording, previewText: tooLong(newsletterIssueLimits.longestPreview) })).toContain('preview');
		expect(validateNewsletterIssue({ ...wording, body: tooLong(newsletterIssueLimits.longestBody) })).toContain('body');
	});
});
