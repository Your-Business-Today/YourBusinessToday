import { skillSwapFields, skillSwapLimits, skillSwapRefusals, type SkillSwapAdGiven } from './skillSwap';

function wordsGiven(given: Record<string, unknown>, field: string): string {
	const value = given[field];
	return typeof value === 'string' ? value.trim() : '';
}

/** What the business will do, checked against its column, or the sentence saying why it does not fit. */
export function validateSkillSwapOffering(given: Record<string, unknown>): string | { refusal: string } {
	const offering = wordsGiven(given, skillSwapFields.offering);
	if (offering === '') return { refusal: skillSwapRefusals.offeringMissing };
	if (offering.length > skillSwapLimits.longestOffering) return { refusal: skillSwapRefusals.offeringTooLong };
	return offering;
}

/** The ad checked against its columns, or the sentence saying which part does not fit. Nothing is cut. */
export function validateSkillSwapAd(given: Record<string, unknown>): SkillSwapAdGiven | { refusal: string } {
	const offering = validateSkillSwapOffering(given);
	if (typeof offering !== 'string') return offering;
	const area = wordsGiven(given, skillSwapFields.area);
	if (area === '') return { refusal: skillSwapRefusals.areaMissing };
	if (area.length > skillSwapLimits.longestArea) return { refusal: skillSwapRefusals.areaTooLong };
	return { offering, area };
}
