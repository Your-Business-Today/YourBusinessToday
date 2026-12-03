import { describe, expect, it } from 'vitest';
import { newsletterEmailOf, unsubscribeAddress } from './newsletterEmail';

const issue = {
	subject: 'Your AI’s first answer is its worst one',
	previewText: 'Ask it twice.',
	body: '## A story\n\nRead [the source](https://example.com/story).\n\n<script>alert(1)</script>\n\n[a trap](javascript:alert(1))'
};
const leaveAddress = unsubscribeAddress('2b1e0e56-5d2f-4d4c-9a51-8f7c5e9a0d11');
const email = newsletterEmailOf(issue, 'reader@example.com', leaveAddress);

describe('an issue as it reaches a subscriber', () => {
	it('goes to the one subscriber with the issue’s subject, and replies come to consulting', () => {
		expect(email).toMatchObject({ to: 'reader@example.com', subject: issue.subject, replyTo: 'consulting@yourbusiness.today' });
	});

	it('carries the subscriber’s own link to leave, in the footer and as a one-click header', () => {
		expect(leaveAddress).toBe('https://yourbusiness.today/newsletter/unsubscribe/2b1e0e56-5d2f-4d4c-9a51-8f7c5e9a0d11');
		expect(email.html).toContain(`href="${leaveAddress}"`);
		expect(email.headers).toEqual({ 'List-Unsubscribe': `<${leaveAddress}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' });
	});

	it('says why the reader has it and who sends it', () => {
		expect(email.html).toContain('because you signed up for it at yourbusiness.today');
		expect(email.html).toContain('Your Business Today Ltd, registered in England and Wales, number 17329446');
	});

	it('renders the Markdown, keeps web links, and shows raw HTML and other links as text', () => {
		expect(email.html).toContain('href="https://example.com/story"');
		expect(email.html).toContain('A story</h2>');
		expect(email.html).not.toContain('<script>');
		expect(email.html).not.toContain('javascript:');
	});

	it('hides the preview line in the page, for the inbox to show', () => {
		expect(email.html).toContain('display:none');
		expect(email.html).toContain('Ask it twice.');
	});
});
