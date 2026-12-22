import type { SupabaseClient } from '@supabase/supabase-js';
import { countFollowUpsSentSince } from '$lib/server/followUps/followUpWriter';
import { countSentSince, readFirstSentAt } from './approachWriter';
import { dailyLimitOn, type DailyLimit } from '$lib/data/approaches/sendingWarmUp';
import { startOfUkDay } from '$lib/data/ukDayBounds';
import { ukClockAt } from '$lib/data/ukClock';

/** How many approach emails have gone today, follow-ups among them, against today's limit as the sending address warms up. */
export type TodaysSending = DailyLimit & { sentToday: number };

export async function readTodaysSending(supabase: SupabaseClient): Promise<TodaysSending> {
	const today = ukClockAt(new Date()).date;
	const dayStart = startOfUkDay(today);
	const [firstEmails, followUps, firstSentAt] = await Promise.all([countSentSince(supabase, dayStart), countFollowUpsSentSince(supabase, dayStart), readFirstSentAt(supabase)]);
	const firstSentOn = firstSentAt === null ? null : ukClockAt(new Date(firstSentAt)).date;
	return { ...dailyLimitOn(today, firstSentOn), sentToday: firstEmails + followUps };
}
