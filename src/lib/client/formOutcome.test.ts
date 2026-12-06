import { describe, expect, it } from 'vitest';
import { isRefusalStatus } from './formOutcome';

describe('what a form action answered', () => {
	it('is a success when the page stands at 200, so its message is never shown as an error', () => {
		expect(isRefusalStatus(200)).toBe(false);
	});

	it('is a refusal when the action failed, so its message is never shown as done', () => {
		expect(isRefusalStatus(400)).toBe(true);
		expect(isRefusalStatus(403)).toBe(true);
	});
});
