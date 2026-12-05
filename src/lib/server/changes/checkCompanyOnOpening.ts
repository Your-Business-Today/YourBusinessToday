import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { isDueACheck } from '$lib/data/changes/recheckRule';
import { readCompanyToCheck } from '$lib/server/register/filingsWriter';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { sweepCompanyFilings } from '$lib/server/register/sweepCompanyFilings';

/**
 * Reads a firm's filings and standing again as it is opened, unless it was checked within the hour, and keeps what is
 * new as the daily check does. Companies House being unreachable costs the fresh look, never the page.
 */
export async function checkCompanyOnOpening(companyNumber: string): Promise<void> {
	if (!isCompaniesHouseConfigured()) return;
	try {
		const supabase = supabaseServiceClient();
		const company = await readCompanyToCheck(supabase, companyNumber);
		const isDue = company !== null && isDueACheck(company.filingsCheckedAt, Date.now());
		if (company === null || !isDue) return;
		await sweepCompanyFilings(supabase, company);
	} catch (failure) {
		console.error('Checking a firm as it was opened failed', failure);
	}
}
