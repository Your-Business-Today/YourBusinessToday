import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeAnyReading, isPickable, readReadingsInTheBand, readingsPerPass } from './prospectCandidates';
import { insertPickedProspects } from './pickedProspectWriter';
import { pickedRowOf } from './pickedProspectRecord';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';
import type { AccountsReading } from '$lib/data/accountsReadingRules';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress, WatchStart } from '$lib/server/watch/watchSource';

const morningRunMilliseconds = 240_000;

/** The morning's picker, given the time a watch run has. */
export const pickProspects = pickProspectsWithin(morningRunMilliseconds);

/**
 * Picks every firm whose accounts reading, kept since the last run, puts it in the band, from the readings the accounts
 * sweep and the cash screens already keep: nobody chooses them. The marker is the time the last reading taken was kept,
 * so a picker stopped by its time carries on from there at its next run.
 */
export function pickProspectsWithin(timeBudgetMilliseconds: number) {
	return (supabase: SupabaseClient, start: WatchStart, progress: WatchProgress) => pickUntil(supabase, start, progress, Date.now() + timeBudgetMilliseconds);
}

async function pickUntil(supabase: SupabaseClient, start: WatchStart, progress: WatchProgress, stopAt: number): Promise<WatchOutcome> {
	const suppressed = await readSuppressedCompanies(supabase);
	let readAfter = start.resumeMarker === '' ? beforeAnyReading : start.resumeMarker;
	let pickedCount = 0;
	for (;;) {
		const readings = await readReadingsInTheBand(supabase, readAfter);
		pickedCount += await pickFrom(supabase, readings, suppressed);
		readAfter = readings.at(-1)?.readAt ?? readAfter;
		await progress(readAfter, pickedCount);
		const isFinished = readings.length < readingsPerPass;
		const isOutOfTime = Date.now() > stopAt;
		if (isFinished || isOutOfTime) return { rowsWritten: pickedCount, resumeMarker: readAfter, note: `${pickedCount} firms in the band, picked now or before.`, isFinished };
	}
}

/** Picks the readings' companies the register shows may be approached, and answers how many that was. */
async function pickFrom(supabase: SupabaseClient, readings: AccountsReading[], suppressed: Set<string>): Promise<number> {
	const companies = await readRegisterCompaniesByNumber(supabase, readings.map((reading) => reading.companyNumber));
	const pickable = readings.filter((reading) => {
		const company = companies.get(reading.companyNumber);
		return company !== undefined && isPickable(company, suppressed);
	});
	await insertPickedProspects(supabase, pickable.map(pickedRowOf));
	return pickable.length;
}
