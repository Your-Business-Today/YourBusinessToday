import { describe, expect, it } from 'vitest';
import { describeSending, noneSent } from './describeSending';

describe('what a sending did, in a sentence', () => {
	it('says how many went and how many the daily limit held back', () => {
		expect(describeSending({ ...noneSent, sent: 25, leftForLater: 4 })).toBe("25 sent, 4 held back by today's limit, still ready to send tomorrow.");
	});

	it('says when email is not configured, so nothing went', () => {
		expect(describeSending({ ...noneSent, leftForLater: 3, isEmailUnconfigured: true })).toContain('Email is not configured');
	});
});
