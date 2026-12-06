import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { stoppingCallsAt } from '$lib/server/companiesHouse/rateBudget';
import { isDueACheck } from '$lib/data/changes/recheckRule';
import { readCompanyToCheck } from '$lib/server/register/filingsWriter';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { sweepCompanyFilings } from '$lib/server/register/sweepCompanyFilings';

/** The longest a page waits for a fresh look at a firm before it draws what is already kept. */
export const openingCheckMilliseconds = 2_500;

/**
 * Reads a firm's filings and standing again as it is opened, unless it was checked within the hour, and keeps what is
 * new as the daily check does. The page waits for it no longer than the opening allowance: Companies House being slow,
 * unreachable or out of calls costs the fresh look, never the page.
 */
export async function checkCompanyOnOpening(companyNumber: string): Promise<void> {
	if (!isCompaniesHouseConfigured()) return;
	const stopAt = Date.now() + openingCheckMilliseconds;
	const check = stoppingCallsAt(stopAt, () => sweepIfDue(companyNumber)).catch(reportFailedCheck);
	await Promise.race([check, allowanceSpent(openingCheckMilliseconds)]);
}

async function sweepIfDue(companyNumber: string): Promise<void> {
	const supabase = supabaseServiceClient();
	const company = await readCompanyToCheck(supabase, companyNumber);
	if (company === null) return;
	const isDue = isDueACheck(company.filingsCheckedAt, Date.now());
	if (!isDue) return;
	await sweepCompanyFilings(supabase, company);
}

function reportFailedCheck(failure: unknown): void {
	console.error('Checking a firm as it was opened failed', failure);
}

function allowanceSpent(milliseconds: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
