import type { SupabaseClient } from '@supabase/supabase-js';
import { cashScreensSource } from '$lib/server/watch/cashScreensSource';

const daysMeasured = 3;
const millisecondsPerDay = 24 * 60 * 60 * 1000;

/** How many companies the covering run has been reading a day, measured over its runs of the last three days. */
export async function readCoveringPace(supabase: SupabaseClient): Promise<number> {
	const since = new Date(Date.now() - daysMeasured * millisecondsPerDay).toISOString();
	const { data, error } = await supabase.from('watch_runs').select('rows_written').eq('source', cashScreensSource.name).gte('started_at', since);
	if (error) throw error;
	const companiesRead = (data ?? []).reduce((read, run) => read + Number(run.rows_written ?? 0), 0);
	return Math.round(companiesRead / daysMeasured);
}
