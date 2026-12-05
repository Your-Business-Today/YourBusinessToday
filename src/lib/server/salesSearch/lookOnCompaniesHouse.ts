import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { searchCompaniesByName } from '$lib/server/companiesHouse/searchCompaniesByName';
import { searchOfficers } from '$lib/server/companiesHouse/searchOfficers';
import type { CompaniesHouseCompany } from '$lib/server/companiesHouse/searchCompaniesHouse';
import type { OfficerSearchResult } from '$lib/server/companiesHouse/officerSearchRecord';

/** What Companies House holds for the words: the companies and the officers of that name. */
export type CompaniesHouseLook = { companies: CompaniesHouseCompany[]; officers: OfficerSearchResult[] };

export const companiesHouseUnread = {
	notConfigured: 'Companies House is not connected, so it cannot be searched.',
	failed: 'Companies House could not be searched just now. Try again in a moment.'
} as const;

/** The companies and officers of that name, or the reason Companies House could not say; being unreachable costs the look, never the page. */
export async function lookOnCompaniesHouse(words: string): Promise<CompaniesHouseLook | string> {
	if (!isCompaniesHouseConfigured()) return companiesHouseUnread.notConfigured;
	try {
		const [companies, officers] = await Promise.all([searchCompaniesByName(words), searchOfficers(words)]);
		return { companies, officers };
	} catch (failure) {
		console.error('Looking on Companies House failed', failure);
		return companiesHouseUnread.failed;
	}
}
