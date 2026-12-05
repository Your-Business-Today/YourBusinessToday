import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables, parseSendingRow } from './approachRecord';
import type { ApproachSending } from '$lib/data/approaches/approach';

/** Whether the hourly sending takes every email ready, not only those a person lined up, and who last moved the switch. */
export async function readApproachSending(supabase: SupabaseClient): Promise<ApproachSending> {
	const { data, error } = await supabase.from(approachTables.sending).select('is_automatic, switched_by, switched_at').maybeSingle();
	if (error) throw error;
	return parseSendingRow(data);
}

/** Moves the switch, as the service: the caller has checked that an administrator asked. */
export async function writeApproachSending(serviceSupabase: SupabaseClient, isAutomatic: boolean, switchedBy: string): Promise<void> {
	const row = { is_the_one_row: true, is_automatic: isAutomatic, switched_by: switchedBy, switched_at: new Date().toISOString() };
	const { error } = await serviceSupabase.from(approachTables.sending).upsert(row, { onConflict: 'is_the_one_row' });
	if (error) throw error;
}
