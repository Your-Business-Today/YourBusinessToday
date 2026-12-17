import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import type { CompanyChoice } from '$lib/data/selfDeclaredBusiness/openingRules';
import { searchCompaniesByName } from '$lib/server/companiesHouse/searchCompaniesByName';


const longestQuery = 160;
const mostChoices = 10;
const dissolvedStatus = 'dissolved';

/** The live companies Companies House finds for what the person typed; none for an empty or overlong search. */
export async function companiesMatching(query: string): Promise<CompanyChoice[]> {
	const words = query.trim();
	if (words === '' || words.length > longestQuery || !isCompaniesHouseConfigured()) return [];
	const found = await searchCompaniesByName(words);
	return found
		.filter((company) => company.companyStatus !== dissolvedStatus)
		.slice(0, mostChoices)
		.map(({ companyNumber, name, address }) => ({ companyNumber, name, address }));
}
