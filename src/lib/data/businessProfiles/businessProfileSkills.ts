import { businessProfileLimits as limits, businessProfilePatterns as patterns } from './businessProfileLimits';
import { businessProfileRefusals as refusals } from './businessProfileRefusals';

/** The skills as given: a list from the connector, or one line of words split at commas from the page. Null when neither. */
export function readSkillsGiven(given: unknown): string[] | null {
	if (typeof given === 'string') return given.split(patterns.skillSeparator).map((skill) => skill.trim()).filter((skill) => skill !== '');
	const isListOfWords = Array.isArray(given) && given.every((skill) => typeof skill === 'string');
	if (!isListOfWords) return null;
	return given.map((skill: string) => skill.trim());
}

/** The sentence saying why the skills do not fit their column, or null when they do. Nothing is dropped to fit. */
export function skillsRefusal(skills: string[] | null): string | null {
	if (skills === null || skills.length === 0) return refusals.skillsMissing;
	if (skills.length > limits.mostSkills) return refusals.tooManySkills;
	const hasEmptyOrLongSkill = skills.some((skill) => skill === '' || skill.length > limits.longestSkill);
	if (hasEmptyOrLongSkill) return refusals.skillTooLong;
	const distinctSkills = new Set(skills.map((skill) => skill.toLowerCase()));
	return distinctSkills.size === skills.length ? null : refusals.skillsRepeated;
}

/** The skills shown one line of words, as the page's field holds them. */
export function skillsAsWords(skills: string[]): string {
	return skills.join(', ');
}
