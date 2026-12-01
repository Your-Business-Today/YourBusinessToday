import { getCauseClasses } from './getCauseClasses';
import { getBugCauseRows } from './bugCauseRows';
import { countBugsByCause } from './bugCauseCounts';
import { boardTabs, type BoardTab } from '$lib/data/boardTab';
import { bugCausePeriodDays, bugCausePeriodQueryKey, parseBugCausePeriod, type BugCauseCount, type BugCausePeriod } from '$lib/data/bugCausePeriod';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The Bugs tab's count of bugs by cause: the period chosen and each class's count in it. */
export type BugCausesOnTab = { period: BugCausePeriod; counts: BugCauseCount[] };

/** The bugs counted by cause for the period the address names, read only on the Bugs tab. */
export async function bugCausesOnTab(
	supabase: SupabaseClient,
	projectId: string,
	url: URL,
	boardTab: BoardTab
): Promise<BugCausesOnTab | null> {
	if (boardTab !== boardTabs.bugs) return null;
	const period = parseBugCausePeriod(url.searchParams.get(bugCausePeriodQueryKey));
	const [classes, bugs] = await Promise.all([getCauseClasses(supabase, projectId), getBugCauseRows(supabase, projectId)]);
	return { period, counts: countBugsByCause(bugs, classes, bugCausePeriodDays[period], new Date()) };
}
