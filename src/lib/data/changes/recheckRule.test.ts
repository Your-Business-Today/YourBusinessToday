import { describe, expect, it } from 'vitest';
import { isDueACheck } from './recheckRule';

const now = Date.parse('2026-12-05T12:00:00Z');

describe('checking a firm when it is opened', () => {
	it('checks one never checked, or last checked over an hour ago', () => {
		expect(isDueACheck(null, now)).toBe(true);
		expect(isDueACheck('2026-12-05T10:59:00Z', now)).toBe(true);
	});

	it('leaves one checked within the hour', () => {
		expect(isDueACheck('2026-12-05T11:30:00Z', now)).toBe(false);
	});
});
