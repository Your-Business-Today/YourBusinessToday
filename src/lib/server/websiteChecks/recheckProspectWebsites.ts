import type { SupabaseClient } from '@supabase/supabase-js';
import { approvedStage } from '$lib/data/prospectApproval';
import { checkClientWebsite } from './checkClientWebsite';
import { findLatestWebsiteChecks } from './websiteCheckStore';
import { isCheckDue } from '$lib/data/websiteCheck/websiteCheck';
import { parseClientRecord, type Client } from '$lib/server/clients/clientRecord';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress } from '$lib/server/watch/watchSource';

const timeBudgetMilliseconds = 240_000;

/** Checks every Prospect never checked, or last checked 90 days or more ago, until none is left or the run's time is up. */
export async function recheckProspectWebsites(supabase: SupabaseClient, progress: WatchProgress): Promise<WatchOutcome> {
	const stopAt = Date.now() + timeBudgetMilliseconds;
	const due = await findProspectsDue(supabase, new Date());
	let checkedCount = 0;
	for (const prospect of due) {
		if (Date.now() >= stopAt) break;
		await checkClientWebsite(supabase, prospect, null);
		checkedCount += 1;
		await progress(prospect.id, checkedCount);
	}
	const isFinished = checkedCount === due.length;
	const note = `${checkedCount} of ${due.length} Prospect website(s) due were checked.`;
	return { rowsWritten: checkedCount, resumeMarker: '', note, isFinished };
}

async function findProspectsDue(supabase: SupabaseClient, now: Date): Promise<Client[]> {
	const { data, error } = await supabase
		.from('clients')
		.select('*')
		.eq('lifecycle_stage', approvedStage);
	if (error) throw error;
	const prospects = (data as Record<string, unknown>[]).map(parseClientRecord);
	const checks = await findLatestWebsiteChecks(supabase, prospects.map((prospect) => prospect.id));
	return prospects.filter((prospect) => isCheckDue(checks.get(prospect.id) ?? null, now));
}
