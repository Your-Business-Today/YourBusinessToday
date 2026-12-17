import { describe, expect, it } from 'vitest';
import { replyFirstLine } from './replyFirstLine';

describe('the first line of a received reply', () => {
	it('is the first line the person wrote, above the email they quoted', () => {
		const body = '\nHappy to hear more, call me Tuesday.\nSam\n\nOn Mon, 15 Dec 2026, Nigel wrote:\n> Your quotes';
		expect(replyFirstLine(body, 'Re: Your quotes')).toBe('Happy to hear more, call me Tuesday.');
	});

	it('is the subject when the body holds only the quoted email', () => {
		expect(replyFirstLine('> Your quotes\n> Nigel', 'Re: Your quotes')).toBe('Re: Your quotes');
	});

	it('is cut short with an ellipsis past 200 characters', () => {
		const line = replyFirstLine('a'.repeat(250), '');
		expect(line).toHaveLength(201);
		expect(line.endsWith('…')).toBe(true);
	});
});
