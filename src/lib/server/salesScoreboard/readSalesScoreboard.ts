import type { SupabaseClient } from '@supabase/supabase-js';
import { salesScoreboardOf, type SalesScoreboard } from '$lib/data/salesScoreboard/salesScoreboard';
import { readInvoicedOutsideJewel } from './readInvoicedOutsideJewel';
import { readScoreboardCounts } from './readScoreboardCounts';
import { readYbtOrganisationId } from './readYbtOrganisation';
import type { ScoreboardWeek } from '$lib/data/salesScoreboard/scoreboardWeek';

/** The scoreboard for a week, read from the records the pipeline and YBT's own books keep. */
export async function readSalesScoreboard(supabase: SupabaseClient, week: ScoreboardWeek): Promise<SalesScoreboard> {
	const organisationId = await readYbtOrganisationId(supabase);
	const [counts, invoiced] = await Promise.all([readScoreboardCounts(supabase, week), readInvoicedOutsideJewel(supabase, organisationId, week)]);
	return salesScoreboardOf(week, counts, invoiced);
}
