import { describe, expect, it } from 'vitest';
import { businessProfileRefusals as refusals } from './businessProfileRefusals';
import { validateBusinessProfile } from './businessProfileRules';

const fits = {
	tradingName: 'Harbour Lane Builders',
	description: 'Extensions and loft conversions.',
	skills: ['builder', 'loft conversions'],
	areaServed: 'London',
	travelsMiles: 25,
	contactEmail: 'hello@harbourlane.example',
	contactPhone: '020 7946 0000',
	website: 'https://harbourlane.example'
};

describe('a business profile is checked against its columns, never repaired', () => {
	it('keeps a profile that fits, with the skills from the page split at commas', () => {
		expect(validateBusinessProfile(fits)).toEqual(fits);
		expect(validateBusinessProfile({ ...fits, skills: 'builder, loft conversions', travelsMiles: '25' })).toEqual(fits);
	});

	it.each([
		['no trading name', { tradingName: ' ' }, refusals.tradingNameMissing],
		['a trading name too long', { tradingName: 'a'.repeat(121) }, refusals.tradingNameTooLong],
		['a description too long', { description: 'a'.repeat(2001) }, refusals.descriptionTooLong],
		['no skills', { skills: [] }, refusals.skillsMissing],
		['skills that are not words', { skills: 7 }, refusals.skillsMissing],
		['thirteen skills', { skills: Array.from({ length: 13 }, (_, i) => `skill ${i}`) }, refusals.tooManySkills],
		['a skill too long', { skills: ['a'.repeat(61)] }, refusals.skillTooLong],
		['an empty skill in the list', { skills: ['builder', ''] }, refusals.skillTooLong],
		['a skill twice', { skills: ['Builder', 'builder'] }, refusals.skillsRepeated],
		['no area', { areaServed: '' }, refusals.areaServedMissing],
		['an area too long', { areaServed: 'a'.repeat(81) }, refusals.areaServedTooLong],
		['no miles', { travelsMiles: '' }, refusals.travelsMilesOutOfRange],
		['part of a mile', { travelsMiles: 2.5 }, refusals.travelsMilesOutOfRange],
		['too far', { travelsMiles: 201 }, refusals.travelsMilesOutOfRange],
		['no distance at all', { travelsMiles: 0 }, refusals.travelsMilesOutOfRange],
		['an email that is no address', { contactEmail: 'hello' }, refusals.contactEmailNotAnAddress],
		['a phone with letters', { contactPhone: 'call me' }, refusals.contactPhoneNotANumber],
		['a website without its scheme', { website: 'harbourlane.example' }, refusals.websiteNotAnAddress]
	])('refuses %s', (_case, change, refusal) => {
		expect(validateBusinessProfile({ ...fits, ...change })).toBe(refusal);
	});

	it('keeps contact details left empty', () => {
		const withoutContact = { ...fits, contactEmail: '', contactPhone: '', website: '' };
		expect(validateBusinessProfile(withoutContact)).toEqual(withoutContact);
	});
});
