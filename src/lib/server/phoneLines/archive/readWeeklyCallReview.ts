import type { SupabaseClient } from '@supabase/supabase-js';
import { ukToday } from '$lib/data/ukClock';
import { lastFullWeek, reviewWeekOf, weekRefusal } from '$lib/data/phoneLines/reviewWeek';
import { weeklyCallReview, type WeeklyCallReview } from '$lib/data/phoneLines/weeklyCallReview';
import { readAllCallGaps, readCallsForCompanyBetween } from './readCallArchive';

/**
 * The company's review of one week of calls: the week the date falls in, or the last full week when none is given.
 * A date in a week not yet over, or in one whose calls are no longer kept, is refused with why.
 */
export async function readWeeklyCallReview(supabase: SupabaseClient, organisationId: string, dateInWeek: string | null): Promise<WeeklyCallReview | string> {
	const today = ukToday();
	const refusal = dateInWeek === null ? null : weekRefusal(dateInWeek, today);
	if (refusal !== null) return refusal;
	const week = dateInWeek === null ? lastFullWeek(today) : reviewWeekOf(dateInWeek);
	const [calls, gaps] = await Promise.all([readCallsForCompanyBetween(supabase, organisationId, week.from, week.to), readAllCallGaps(supabase)]);
	return weeklyCallReview(week, calls, gaps);
}
