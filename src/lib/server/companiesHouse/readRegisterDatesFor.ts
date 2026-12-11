import { companiesHouseApiOrigin, requestCompaniesHouse } from './companiesHouseRequest';
import { parseCompanyDates } from './companyDatesRecord';
import type { CompanyStatutoryDates } from '$lib/data/companyDeadlines/companyStatutoryDates';

export async function readRegisterDatesFor(companyNumber: string): Promise<CompanyStatutoryDates> {
	const url = new URL(`/company/${encodeURIComponent(companyNumber)}`, companiesHouseApiOrigin);
	return parseCompanyDates(await requestCompaniesHouse(url));
}
