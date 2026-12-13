import { describe, expect, it } from 'vitest';
import { expiryOfCodeSentAt, freshSecondStepCode, hashOfSecondStepCode, isSameHash, isTooSoonAfter } from './secondStepCodes';

const sessionId = 'b0c1d2e3-0000-4000-8000-000000000001';

describe('second-step codes', () => {
	it('are six digits', () => {
		expect(freshSecondStepCode()).toMatch(/^[0-9]{6}$/);
	});

	it('are kept as a hash salted by their session', () => {
		const hash = hashOfSecondStepCode(sessionId, '042917');
		expect(hash).toMatch(/^[0-9a-f]{64}$/);
		expect(isSameHash(hash, hashOfSecondStepCode(sessionId, '042917'))).toBe(true);
		expect(isSameHash(hash, hashOfSecondStepCode(sessionId, '042918'))).toBe(false);
		expect(isSameHash(hash, hashOfSecondStepCode('another-session', '042917'))).toBe(false);
	});

	it('last ten minutes', () => {
		expect(expiryOfCodeSentAt(new Date('2026-12-13T10:00:00Z')).toISOString()).toBe('2026-12-13T10:10:00.000Z');
	});

	it('are emailed no more than once a minute', () => {
		const now = new Date('2026-12-13T10:01:00Z');
		expect(isTooSoonAfter('2026-12-13T10:00:30Z', now)).toBe(true);
		expect(isTooSoonAfter('2026-12-13T10:00:00Z', now)).toBe(false);
	});
});
