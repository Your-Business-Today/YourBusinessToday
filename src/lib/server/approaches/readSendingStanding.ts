import type { SupabaseClient } from '@supabase/supabase-js';
import { approachesPerDay } from '$lib/data/approaches/approachRules';
import { countSentSince } from './approachWriter';
import { readApproachSending } from './approachSending';
import { startOfUkDay } from '$lib/data/ukDayBounds';
import { ukClockAt } from '$lib/data/ukClock';
import type { ApproachSending } from '$lib/data/approaches/approach';

/** How sending stands today: how many have gone against the daily cap, and whether the weekday run sends by itself. */
export type SendingStanding = { sentToday: number; perDay: number; sending: ApproachSending };

export async function readSendingStanding(supabase: SupabaseClient): Promise<SendingStanding> {
	const today = startOfUkDay(ukClockAt(new Date()).date);
	const [sentToday, sending] = await Promise.all([countSentSince(supabase, today), readApproachSending(supabase)]);
	return { sentToday, perDay: approachesPerDay, sending };
}
