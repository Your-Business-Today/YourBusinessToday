import type { SupabaseClient } from '@supabase/supabase-js';
import { readLatestRun } from '$lib/server/watch/watchRunLog';
import { standingOf, type BackgroundRun } from '$lib/data/backgroundRuns/backgroundRun';

/** How the latest run of a source stands, or null when it has never run. */
export async function readBackgroundRun(supabase: SupabaseClient, sourceName: string): Promise<BackgroundRun | null> {
	const latest = await readLatestRun(supabase, sourceName);
	return latest === null ? null : standingOf(latest, Date.now());
}
