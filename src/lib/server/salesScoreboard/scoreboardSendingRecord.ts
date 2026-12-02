import type { SupabaseClient } from '@supabase/supabase-js';

const sendingsTable = 'sales_scoreboard_sendings';

/** Whether the scoreboard for the week starting on the Monday has gone already. */
export async function wasScoreboardSent(supabase: SupabaseClient, weekMonday: string): Promise<boolean> {
	const { data, error } = await supabase.from(sendingsTable).select('week_monday').eq('week_monday', weekMonday).maybeSingle();
	if (error) throw error;
	return data !== null;
}

/** Keeps the week as sent, so the morning's later knocks send nothing. */
export async function recordScoreboardSent(supabase: SupabaseClient, weekMonday: string, recipientCount: number): Promise<void> {
	const row = { week_monday: weekMonday, recipient_count: recipientCount };
	const { error } = await supabase.from(sendingsTable).upsert(row, { onConflict: 'week_monday', ignoreDuplicates: true });
	if (error) throw error;
}
