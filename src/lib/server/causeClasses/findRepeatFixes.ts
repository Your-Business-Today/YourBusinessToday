import { getBugCauseRows, type BugCauseRow } from './bugCauseRows';
import { repeatFixesOf, type CheckedFix } from './repeatFixes';
import { isBugTitle } from '$lib/data/developmentKind';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The FIX tasks done on the project lately on the same area as this FIX; none for a task that is not a FIX. */
export async function findRepeatFixes(supabase: SupabaseClient, projectId: string, fix: CheckedFix): Promise<BugCauseRow[]> {
	if (!isBugTitle(fix.title)) return [];
	const bugs = await getBugCauseRows(supabase, projectId);
	return repeatFixesOf(fix, bugs, new Date());
}
