/** The limits of business_profiles (0497), stated once for the form, the connector and the migration. */
export const businessProfileLimits = {
	longestTradingName: 120,
	longestDescription: 2000,
	mostSkills: 12,
	longestSkill: 60,
	longestAreaServed: 80,
	fewestMilesTravelled: 1,
	mostMilesTravelled: 200,
	longestContactEmail: 254,
	longestContactPhone: 30,
	longestWebsite: 200
} as const;

export const businessProfilePatterns = {
	contactEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
	contactPhone: /^\+?[0-9 ()-]{6,30}$/,
	website: /^https?:\/\/[^\s]+$/,
	skillSeparator: /[,\n]/
} as const;

export const businessProfileFields = {
	organisationId: 'organisationId',
	tradingName: 'tradingName',
	description: 'description',
	skills: 'skills',
	areaServed: 'areaServed',
	travelsMiles: 'travelsMiles',
	contactEmail: 'contactEmail',
	contactPhone: 'contactPhone',
	website: 'website',
	isPublished: 'isPublished',
	skill: 'skill',
	place: 'place'
} as const;
