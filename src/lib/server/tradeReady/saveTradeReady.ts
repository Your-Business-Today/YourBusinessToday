import { validateTradeReadySave } from '$lib/data/tradeReady/account/tradeReadySaveRules';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Saves what the person's phone holds to their account, replacing the last save; the reason it was refused, or null once saved. */
export async function saveTradeReadyFor(supabase: SupabaseClient, accountId: string, saved: unknown, language: unknown): Promise<string | null> {
	const problem = validateTradeReadySave(saved, language);
	if (problem !== null) return problem;
	const save = { account_id: accountId, saved, language, saved_at: new Date().toISOString() };
	const { error } = await supabase.from('trade_ready_saves').upsert(save, { onConflict: 'account_id' });
	if (error) throw error;
	return null;
}
