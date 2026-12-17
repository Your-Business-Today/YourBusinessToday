import { businessProfileLimits as limits } from './businessProfileLimits';

/** Each sentence a business profile is refused with, naming the field and its limit. */
export const businessProfileRefusals = {
	tradingNameMissing: 'Give the trading name the business is known by.',
	tradingNameTooLong: `The trading name is at most ${limits.longestTradingName} characters.`,
	descriptionTooLong: `The description is at most ${limits.longestDescription} characters.`,
	skillsMissing: 'Give at least one skill the business offers, such as builder or roofer.',
	tooManySkills: `A profile lists at most ${limits.mostSkills} skills.`,
	skillTooLong: `Each skill is at most ${limits.longestSkill} characters.`,
	skillsRepeated: 'Each skill is listed once.',
	areaServedMissing: 'Give the town or postcode the business works from.',
	areaServedTooLong: `The area served is at most ${limits.longestAreaServed} characters.`,
	areaServedNotFound: 'That town or postcode was not found on the map. Give a UK town or a full postcode.',
	travelsMilesOutOfRange: `How far the business travels is a whole number of miles from ${limits.fewestMilesTravelled} to ${limits.mostMilesTravelled}.`,
	contactEmailNotAnAddress: `The contact email is one address of at most ${limits.longestContactEmail} characters, or left empty.`,
	contactPhoneNotANumber: `The contact phone is digits, spaces, brackets and dashes, at most ${limits.longestContactPhone} characters, or left empty.`,
	websiteNotAnAddress: `The website starts with https:// and is at most ${limits.longestWebsite} characters, or left empty.`,
	isPublishedNotYesOrNo: 'Say isPublished true to publish the profile or false to withdraw it.',
	noProfileYet: 'The organisation has no business profile yet. Save one before publishing it.',
	skillMissing: 'Name the skill wanted, such as builder.',
	placeMissing: 'Name the town or postcode the work is in.',
	placeNotFound: 'That town or postcode was not found on the map. Give a UK town or a full postcode.'
} as const;
