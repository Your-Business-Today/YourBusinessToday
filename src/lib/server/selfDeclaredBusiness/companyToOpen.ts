import { openingLimits } from '$lib/data/selfDeclaredBusiness/openingRules';
import { CompaniesHouseRefusal } from '$lib/server/companiesHouse/companiesHouseRequest';
import { getCompanyProfile } from '$lib/server/companiesHouse/getCompanyProfile';
import type { OpeningRefused } from './selfDeclaredBusinessRecord';

export type CompanyOnRegister = { companyNumber: string; name: string };

const notFound = 404;
const dissolvedStatus = 'dissolved';

export const companyRefusals = {
	notOnRegister: 'Companies House has no company with that number. Search for your company again and choose it from the list.',
	dissolved: 'Companies House lists that company as dissolved, so it cannot be opened here.',
	nameTooLong: `That company's name is longer than ${openingLimits.longestCompanyName} characters. Book a call at the contact page and we will open it for you.`
} as const;

/** The company as Companies House names it for the number given, or why it cannot be opened. */
export async function companyToOpen(companyNumber: string): Promise<CompanyOnRegister | OpeningRefused> {
	const profile = await profileOrNull(companyNumber);
	if (profile === null || profile.name === '') return { refusal: companyRefusals.notOnRegister };
	if (profile.status === dissolvedStatus) return { refusal: companyRefusals.dissolved };
	if (profile.name.length > openingLimits.longestCompanyName) return { refusal: companyRefusals.nameTooLong };
	return { companyNumber, name: profile.name };
}

async function profileOrNull(companyNumber: string) {
	try {
		return await getCompanyProfile(companyNumber);
	} catch (problem) {
		const isUnknownNumber = problem instanceof CompaniesHouseRefusal && problem.status === notFound;
		if (isUnknownNumber) return null;
		throw problem;
	}
}
