import { describe, expect, it } from 'vitest';
import { skillSwapLimits, skillSwapRefusals } from './skillSwap';
import { validateSkillSwapAd, validateSkillSwapOffering } from './skillSwapRules';

const tooLong = (length: number) => 'a'.repeat(length + 1);

describe('a skill swap ad and offer are checked against their columns', () => {
	it.each([
		[{ offering: '', area: 'Bristol' }, skillSwapRefusals.offeringMissing],
		[{ offering: tooLong(skillSwapLimits.longestOffering), area: 'Bristol' }, skillSwapRefusals.offeringTooLong],
		[{ offering: 'I will paint your roof', area: '  ' }, skillSwapRefusals.areaMissing],
		[{ offering: 'I will paint your roof', area: tooLong(skillSwapLimits.longestArea) }, skillSwapRefusals.areaTooLong]
	])('refuses %o', (given, refusal) => {
		expect(validateSkillSwapAd(given)).toEqual({ refusal });
	});

	it('keeps the words as given, trimmed', () => {
		expect(validateSkillSwapAd({ offering: ' I will paint your roof ', area: 'BS1' })).toEqual({ offering: 'I will paint your roof', area: 'BS1' });
	});

	it('takes an offer of exactly the longest length and refuses anything that is not words', () => {
		const longest = 'a'.repeat(skillSwapLimits.longestOffering);
		expect(validateSkillSwapOffering({ offering: longest })).toBe(longest);
		expect(validateSkillSwapOffering({ offering: 7 })).toEqual({ refusal: skillSwapRefusals.offeringMissing });
	});
});
