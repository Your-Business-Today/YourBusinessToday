import type { BusinessProfileGiven } from './businessProfile';
import { businessProfileFields as fields, businessProfileLimits as limits, businessProfilePatterns as patterns } from './businessProfileLimits';
import { businessProfileRefusals as refusals } from './businessProfileRefusals';
import { readSkillsGiven, skillsRefusal } from './businessProfileSkills';

export { businessProfileFields, businessProfileLimits } from './businessProfileLimits';

function givenText(given: Record<string, unknown>, field: string): string {
	const value = given[field];
	return typeof value === 'string' ? value.trim() : '';
}

function requiredTextRefusal(text: string, longest: number, missing: string, tooLong: string): string | null {
	if (text === '') return missing;
	return text.length > longest ? tooLong : null;
}

function optionalTextRefusal(text: string, longest: number, pattern: RegExp, refusal: string): string | null {
	if (text === '') return null;
	const fits = text.length <= longest && pattern.test(text);
	return fits ? null : refusal;
}

function descriptionRefusal(description: string): string | null {
	return description.length > limits.longestDescription ? refusals.descriptionTooLong : null;
}

/** The miles as a whole number within the limits, or null when what was given is not one. */
export function readTravelsMiles(given: unknown): number | null {
	const isNumberOrWords = typeof given === 'number' || (typeof given === 'string' && given.trim() !== '');
	if (!isNumberOrWords) return null;
	const miles = Number(given);
	const isWithinLimits = Number.isInteger(miles) && miles >= limits.fewestMilesTravelled && miles <= limits.mostMilesTravelled;
	return isWithinLimits ? miles : null;
}

/** The profile checked against its columns, or the sentence saying which field does not fit. Nothing is cut or rounded to fit. */
export function validateBusinessProfile(given: Record<string, unknown>): BusinessProfileGiven | string {
	const skills = readSkillsGiven(given[fields.skills]);
	const travelsMiles = readTravelsMiles(given[fields.travelsMiles]);
	const profile = {
		tradingName: givenText(given, fields.tradingName),
		description: givenText(given, fields.description),
		skills: skills ?? [],
		areaServed: givenText(given, fields.areaServed),
		travelsMiles: travelsMiles ?? 0,
		contactEmail: givenText(given, fields.contactEmail),
		contactPhone: givenText(given, fields.contactPhone),
		website: givenText(given, fields.website)
	};
	const refusalsInOrder = [
		requiredTextRefusal(profile.tradingName, limits.longestTradingName, refusals.tradingNameMissing, refusals.tradingNameTooLong),
		descriptionRefusal(profile.description),
		skillsRefusal(skills),
		requiredTextRefusal(profile.areaServed, limits.longestAreaServed, refusals.areaServedMissing, refusals.areaServedTooLong),
		travelsMiles === null ? refusals.travelsMilesOutOfRange : null,
		optionalTextRefusal(profile.contactEmail, limits.longestContactEmail, patterns.contactEmail, refusals.contactEmailNotAnAddress),
		optionalTextRefusal(profile.contactPhone, limits.longestContactPhone, patterns.contactPhone, refusals.contactPhoneNotANumber),
		optionalTextRefusal(profile.website, limits.longestWebsite, patterns.website, refusals.websiteNotAnAddress)
	];
	return refusalsInOrder.find((refusal) => refusal !== null) ?? profile;
}
