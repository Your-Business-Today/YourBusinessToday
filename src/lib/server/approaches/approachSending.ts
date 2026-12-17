import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables, parseSendingRow } from './approachRecord';
import type { ApproachSending } from '$lib/data/approaches/approach';

/** Whether the hourly sending takes every email ready, not only those a person lined up, who last moved the switch, and the pace a person set. Every column is read, so the pace reads as none until its column exists. */
export async function readApproachSending(supabase: SupabaseClient): Promise<ApproachSending> {
	const { data, error } = await supabase.from(approachTables.sending).select('*').maybeSingle();
	if (error) throw error;
	return parseSendingRow(data);
}

/** Moves the switch, as the service: the caller has checked that an administrator asked. */
export async function writeApproachSending(serviceSupabase: SupabaseClient, isAutomatic: boolean, switchedBy: string): Promise<void> {
	const row = { is_the_one_row: true, is_automatic: isAutomatic, switched_by: switchedBy, switched_at: new Date().toISOString() };
	const { error } = await serviceSupabase.from(approachTables.sending).upsert(row, { onConflict: 'is_the_one_row' });
	if (error) throw error;
}

/** Sets the most a day the hourly sending keeps to, or none, as the service: the caller has checked that staff asked. */
export async function writeDailyPace(serviceSupabase: SupabaseClient, dailyPace: number | null): Promise<void> {
	const row = { is_the_one_row: true, daily_pace: dailyPace };
	const { error } = await serviceSupabase.from(approachTables.sending).upsert(row, { onConflict: 'is_the_one_row' });
	if (error) throw error;
}
