import { businessProfileLimits as limits } from '$lib/data/businessProfiles/businessProfileLimits';
import { textField } from '../actionTypes';
import { organisationIdField } from './organisationDetailsFields';

const textUpTo = (description: string, longest: number) => ({ type: 'string', maxLength: longest, description });

/** The connector's fields of a business profile, holding the same limits as the page's form and the column. */
export const businessProfileInputFields = {
	organisationId: organisationIdField,
	tradingName: textUpTo('The name the business trades under', limits.longestTradingName),
	description: textUpTo('What the business does, in a few sentences, or empty', limits.longestDescription),
	skills: {
		type: 'array',
		items: { type: 'string', maxLength: limits.longestSkill },
		minItems: 1,
		maxItems: limits.mostSkills,
		description: `The trades the business offers, such as builder or roofer, at most ${limits.mostSkills}`
	},
	areaServed: textUpTo('The UK town or postcode the business works from', limits.longestAreaServed),
	travelsMiles: {
		type: 'integer',
		minimum: limits.fewestMilesTravelled,
		maximum: limits.mostMilesTravelled,
		description: 'How many miles from there the business travels for work'
	},
	contactEmail: textUpTo('The email people reach the business at, or empty', limits.longestContactEmail),
	contactPhone: textUpTo('The phone number people reach the business on, or empty', limits.longestContactPhone),
	website: textUpTo('The business website, starting https://, or empty', limits.longestWebsite)
};

export const businessSearchFields = {
	skill: textField('The skill wanted, in the person\'s words, such as builder'),
	place: textField('The UK town or postcode the work is in, such as London')
};

export const isPublishedField = { type: 'boolean', description: 'true to publish the profile so anyone signed in can find it, false to withdraw it' };
