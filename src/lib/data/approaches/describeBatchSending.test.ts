import { describe, expect, it } from 'vitest';
import { describeBatchSending } from './describeBatchSending';

const none = { sent: 0, withheld: 0, failed: 0, leftForLater: 0, isEmailUnconfigured: false };

describe('what an approval did, in a sentence', () => {
	it('says how many went and how many wait for the next run', () => {
		expect(describeBatchSending({ ...none, sent: 25, leftForLater: 4 })).toBe("Approved. 25 sent, 4 go on the next weekday's run.");
	});

	it('says when email is not configured, so nothing went', () => {
		expect(describeBatchSending({ ...none, leftForLater: 3, isEmailUnconfigured: true })).toContain('Email is not configured');
	});
});
