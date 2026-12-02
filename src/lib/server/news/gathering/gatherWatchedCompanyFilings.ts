import { daysAgo } from '$lib/data/days';
import { firstSweepEventDays } from '$lib/data/filingRules';
import { getCompanyProfile } from '$lib/server/companiesHouse/getCompanyProfile';
import { getFilingHistory } from '$lib/server/companiesHouse/getFilingHistory';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { companyFilingStories } from './companyFilingStories';
import { fileGatheredStories } from './fileGatheredStories';
import { findNewsWatchers } from './newsWatchers';
import { watchedCompaniesOf, type CompanyWatch } from './watchedCompanies';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress, WatchStart } from '$lib/server/watch/watchSource';
import type { SupabaseClient } from '@supabase/supabase-js';

const timeBudgetMilliseconds = 200_000;
export const watchedFilingsOff = 'Companies House is not configured: no key, so the filings of watched companies are off until it exists. Gazette notices for them still arrive.';

/** Every watched company's recent filings and standing, a company at a time in number order, carried on from where a run cut off stopped. */
export async function gatherWatchedCompanyFilings(supabase: SupabaseClient, start: WatchStart, progress: WatchProgress): Promise<WatchOutcome> {
	if (!isCompaniesHouseConfigured()) return { rowsWritten: 0, resumeMarker: start.resumeMarker, note: watchedFilingsOff, isFinished: true };
	const watchedCompanies = watchedCompaniesOf(await findNewsWatchers(supabase));
	const companyNumbers = [...watchedCompanies.keys()].sort().filter((companyNumber) => companyNumber > start.resumeMarker);
	const stopAt = Date.now() + timeBudgetMilliseconds;
	let rowsWritten = 0;
	let checked = 0;
	for (const companyNumber of companyNumbers) {
		const isOutOfTime = Date.now() > stopAt;
		if (isOutOfTime) return { rowsWritten, resumeMarker: companyNumbers[checked - 1] ?? start.resumeMarker, note: `Out of time after ${checked} companies.`, isFinished: false };
		rowsWritten += await gatherCompany(supabase, watchedCompanies.get(companyNumber) ?? []);
		checked += 1;
		await progress(companyNumber, rowsWritten);
	}
	return { rowsWritten, resumeMarker: '', note: `Checked ${checked} watched companies; ${rowsWritten} stories went into Business News.`, isFinished: true };
}

async function gatherCompany(supabase: SupabaseClient, watches: CompanyWatch[]): Promise<number> {
	const [watch] = watches;
	if (watch === undefined) return 0;
	const [profile, filings] = await Promise.all([getCompanyProfile(watch.companyNumber), getFilingHistory(watch.companyNumber)]);
	const since = daysAgo(firstSweepEventDays);
	const recentFilings = filings.filter((filing) => filing.filedOn >= since);
	const tally = await fileGatheredStories(supabase, 'companies_house', companyFilingStories(watches, profile, recentFilings));
	return tally.filed;
}
