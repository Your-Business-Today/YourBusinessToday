import { everySalesSkillKey, isSalesSkillKey, type SalesSkillKey } from './salesSkillKeys';

/** The limits of sales_skill_versions (0334), stated once for the form, the connector and the migration. */
export const salesSkillLimits = {
	longestWording: 20000
} as const;

export const salesSkillFields = {
	key: 'key',
	wording: 'wording',
	versionId: 'versionId'
} as const;

export const salesSkillRefusals = {
	keyUnknown: `The skill must be one of: ${everySalesSkillKey.join(', ')}.`,
	wordingMissing: 'Give the whole wording of the skill.',
	wordingTooLong: `The wording can be at most ${salesSkillLimits.longestWording} characters.`,
	wordingUnchanged: 'That is the wording the skill has now.',
	versionUnknown: 'There is no saved wording with that id.'
} as const;

export type SalesSkillWording = { key: SalesSkillKey; wording: string };

/** The skill and its new wording checked against their columns, or the sentence saying what does not fit. */
export function validateSalesSkillWording(given: Record<string, string>): SalesSkillWording | string {
	const key = (given[salesSkillFields.key] ?? '').trim();
	const wording = (given[salesSkillFields.wording] ?? '').trim();
	if (!isSalesSkillKey(key)) return salesSkillRefusals.keyUnknown;
	if (wording === '') return salesSkillRefusals.wordingMissing;
	if (wording.length > salesSkillLimits.longestWording) return salesSkillRefusals.wordingTooLong;
	return { key, wording };
}
