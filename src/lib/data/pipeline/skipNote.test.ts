import { describe, expect, it } from 'vitest';
import { longestSkipReason, readSkipNote, skipReasonTooLong } from './skipNote';

describe('the note a skip keeps', () => {
	it('keeps the reason as a note on the firm', () => {
		expect(readSkipNote('  Part of a national chain  ')).toEqual({ kept: { kind: 'note', body: 'Skipped: Part of a national chain' } });
	});

	it('keeps nothing when no reason is given', () => {
		expect(readSkipNote('   ')).toEqual({ kept: null });
	});

	it('refuses a reason too long for the column rather than cutting it', () => {
		expect(readSkipNote('a'.repeat(longestSkipReason))).not.toBe(skipReasonTooLong);
		expect(readSkipNote('a'.repeat(longestSkipReason + 1))).toBe(skipReasonTooLong);
	});
});
