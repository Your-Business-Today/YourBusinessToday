import { describe, expect, it } from 'vitest';
import { salesSkillLimits, salesSkillRefusals, validateSalesSkillWording } from './salesSkillRules';

describe('a sales skill wording is checked against its column', () => {
	it('keeps a known skill with its wording trimmed', () => {
		expect(validateSalesSkillWording({ key: 'approach_shape', wording: '  Open with the race. ' })).toEqual({
			key: 'approach_shape',
			wording: 'Open with the race.'
		});
	});

	it('refuses an unknown skill, an empty wording and one too long, never cutting it to fit', () => {
		expect(validateSalesSkillWording({ key: 'newsletter', wording: 'x' })).toBe(salesSkillRefusals.keyUnknown);
		expect(validateSalesSkillWording({ key: 'approach_voice', wording: ' ' })).toBe(salesSkillRefusals.wordingMissing);
		const tooLong = 'x'.repeat(salesSkillLimits.longestWording + 1);
		expect(validateSalesSkillWording({ key: 'approach_voice', wording: tooLong })).toBe(salesSkillRefusals.wordingTooLong);
	});
});
