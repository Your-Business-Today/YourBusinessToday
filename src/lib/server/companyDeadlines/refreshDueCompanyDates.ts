import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { findDatedOrganisationsDue } from './datedOrganisationsDue';
import { refreshCompanyDates } from './refreshCompanyDates';
import { companyDatesRefusals } from './companyDatesRefusals';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress, WatchStart } from '$lib/server/watch/watchSource';
import type { SupabaseClient } from '@supabase/supabase-js';

const timeBudgetMilliseconds = 200_000;

/** Reads again the dates of every organisation with Deadlines on, the longest unread first, until done or out of time. */
export async function refreshDueCompanyDates(supabase: SupabaseClient, start: WatchStart, progress: WatchProgress): Promise<WatchOutcome> {
	if (!isCompaniesHouseConfigured()) return { rowsWritten: 0, resumeMarker: start.resumeMarker, note: companyDatesRefusals.noKey, isFinished: true };
	const organisations = await findDatedOrganisationsDue(supabase);
	const stopAt = Date.now() + timeBudgetMilliseconds;
	let rowsWritten = 0;
	let refusals = 0;
	for (const organisation of organisations) {
		const isOutOfTime = Date.now() > stopAt;
		if (isOutOfTime) return { rowsWritten, resumeMarker: organisation.id, note: `Out of time after ${rowsWritten} organisations.`, isFinished: false };
		const refreshed = await refreshCompanyDates(supabase, organisation);
		if (typeof refreshed === 'string') refusals += 1;
		rowsWritten += 1;
		await progress(organisation.id, rowsWritten);
	}
	const note = `Read the Companies House dates of ${rowsWritten} organisations; ${refusals} could not be read and say why on their Deadlines page.`;
	return { rowsWritten, resumeMarker: '', note, isFinished: true };
}
