import { companiesHouseApiOrigin, requestCompaniesHouse } from './companiesHouseRequest';
import { postcodeOfRegisteredAddress } from './registeredAddress';
import type { CompaniesHouseCompany } from './searchCompaniesHouse';

const companySearchPath = '/search/companies';
const longestResultPage = 20;

/** The companies Companies House finds for a name or a number, as its own search ranks them. */
export async function searchCompaniesByName(query: string): Promise<CompaniesHouseCompany[]> {
	const url = new URL(companySearchPath, companiesHouseApiOrigin);
	url.searchParams.set('q', query);
	url.searchParams.set('items_per_page', String(longestResultPage));
	return parseNamedCompanies(await requestCompaniesHouse(url));
}

export function parseNamedCompanies(body: Record<string, unknown>): CompaniesHouseCompany[] {
	const items = Array.isArray(body.items) ? (body.items as Record<string, unknown>[]) : [];
	return items.map(parseNamedCompany).filter((company) => company.companyNumber !== '');
}

function parseNamedCompany(item: Record<string, unknown>): CompaniesHouseCompany {
	return {
		companyNumber: String(item.company_number ?? ''),
		name: String(item.title ?? ''),
		incorporatedOn: String(item.date_of_creation ?? ''),
		dissolvedOn: String(item.date_of_cessation ?? ''),
		companyStatus: String(item.company_status ?? ''),
		address: String(item.address_snippet ?? ''),
		postcode: postcodeOfRegisteredAddress(item.address),
		sicCodes: []
	};
}
