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
	if (profile === null) return { refusal: companyRefusals.notOnRegister };
	const { name, status } = profile;
	if (name === '') return { refusal: companyRefusals.notOnRegister };
	if (status === dissolvedStatus) return { refusal: companyRefusals.dissolved };
	if (name.length > openingLimits.longestCompanyName) return { refusal: companyRefusals.nameTooLong };
	return { companyNumber, name };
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
