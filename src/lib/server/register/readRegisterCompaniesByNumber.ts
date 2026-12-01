import type { SupabaseClient } from '@supabase/supabase-js';
import { parseRegisterCompanyRecord, type RegisterCompany } from './registerCompanyRecord';

const numbersPerRead = 200;

/** The register rows of many companies at once, by company number, read in batches small enough for one request each. */
export async function readRegisterCompaniesByNumber(supabase: SupabaseClient, companyNumbers: string[]): Promise<Map<string, RegisterCompany>> {
	const companies = new Map<string, RegisterCompany>();
	for (let first = 0; first < companyNumbers.length; first += numbersPerRead) {
		const batch = companyNumbers.slice(first, first + numbersPerRead);
		const { data, error } = await supabase.from('register_companies').select('*').in('company_number', batch);
		if (error) throw error;
		data.map(parseRegisterCompanyRecord).forEach((company) => companies.set(company.companyNumber, company));
	}
	return companies;
}
