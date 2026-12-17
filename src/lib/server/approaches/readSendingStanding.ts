import type { SupabaseClient } from '@supabase/supabase-js';
import { readApproachSending } from './approachSending';
import { readTodaysSending, type TodaysSending } from './readTodaysSending';
import type { ApproachSending } from '$lib/data/approaches/approach';

/** How sending stands today: how many have gone against today's limit, whether the hourly sending takes every email ready by itself, and the pace it keeps to. */
export type SendingStanding = TodaysSending & { sending: ApproachSending; dailyPace: number | null };

export async function readSendingStanding(supabase: SupabaseClient): Promise<SendingStanding> {
	const [today, sending] = await Promise.all([readTodaysSending(supabase), readApproachSending(supabase)]);
	return { ...today, sending, dailyPace: sending.dailyPace };
}
