import { describe, expect, it } from 'vitest';
import { contractPositionLimits as limits } from '$lib/data/contractPositionRules';
import { starterContractPositions } from './starterContractPositions';
import { fallbackRefusal, stanceRefusal, topicRefusal, validatePositionGiven } from './validatePositionGiven';

const liability = { topic: 'Limitation of liability', stance: 'Capped at a year of fees.' };

describe('validatePositionGiven', () => {
	it('keeps a position with no fallback as null', () => {
		expect(validatePositionGiven({ ...liability, fallback: '' })).toEqual({ ...liability, fallback: null });
	});

	it('refuses a missing topic or stance by name', () => {
		expect(validatePositionGiven({ stance: liability.stance })).toBe(topicRefusal);
		expect(validatePositionGiven({ topic: liability.topic })).toBe(stanceRefusal);
	});

	it('refuses a fallback longer than its column rather than cutting it', () => {
		const tooLong = 'x'.repeat(limits.longestFallback + 1);
		expect(validatePositionGiven({ ...liability, fallback: tooLong })).toBe(fallbackRefusal);
	});

	it('takes every starter position as given', () => {
		const checked = starterContractPositions.map((position) => validatePositionGiven(position));
		expect(checked).toEqual(starterContractPositions);
	});
});
