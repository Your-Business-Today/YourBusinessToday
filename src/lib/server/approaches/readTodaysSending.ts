import type { SupabaseClient } from '@supabase/supabase-js';
import { countSentSince, readFirstSentAt } from './approachWriter';
import { dailyLimitOn, type DailyLimit } from '$lib/data/approaches/sendingWarmUp';
import { startOfUkDay } from '$lib/data/ukDayBounds';
import { ukClockAt } from '$lib/data/ukClock';

/** How many approach emails have gone today, against today's limit as the sending address warms up. */
export type TodaysSending = DailyLimit & { sentToday: number };

export async function readTodaysSending(supabase: SupabaseClient): Promise<TodaysSending> {
	const today = ukClockAt(new Date()).date;
	const [sentToday, firstSentAt] = await Promise.all([countSentSince(supabase, startOfUkDay(today)), readFirstSentAt(supabase)]);
	const firstSentOn = firstSentAt === null ? null : ukClockAt(new Date(firstSentAt)).date;
	return { ...dailyLimitOn(today, firstSentOn), sentToday };
}
