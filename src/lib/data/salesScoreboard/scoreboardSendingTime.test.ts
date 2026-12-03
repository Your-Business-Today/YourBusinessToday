import { describe, expect, it } from 'vitest';
import { whyNotSendingAt } from './scoreboardSendingTime';

describe('when the scoreboard is sent', () => {
	it('is due from seven on a Monday morning, UK time', () => {
		expect(whyNotSendingAt(new Date('2026-12-07T07:15:00Z'))).toBeNull();
		expect(whyNotSendingAt(new Date('2026-06-15T06:15:00Z'))).toBeNull();
	});

	it('waits until seven', () => {
		expect(whyNotSendingAt(new Date('2026-12-07T06:15:00Z'))).toContain('before 07:00');
	});

	it('is never sent on another day', () => {
		expect(whyNotSendingAt(new Date('2026-12-08T07:15:00Z'))).toContain('not Monday');
	});
});
