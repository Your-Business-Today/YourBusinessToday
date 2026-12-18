import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';
import type { TradeReadyAccount, TradeReadySave } from '$lib/data/tradeReady/account/tradeReadyAccount';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The account's Trade Ready, read for the page and the connector alike; empty until the tables exist. */
export async function readTradeReadyAccount(supabase: SupabaseClient, accountId: string, email: string): Promise<TradeReadyAccount> {
	const [save, hasAskedForReminders] = await Promise.all([readTradeReadySave(supabase, accountId), readWantsReminders(supabase, accountId)]);
	return { email, save, hasAskedForReminders };
}

/** The account's save, or null when it has none or the table does not exist yet. */
export async function readTradeReadySave(supabase: SupabaseClient, accountId: string): Promise<TradeReadySave | null> {
	const { data, error } = await supabase.from('trade_ready_saves').select('saved, language, saved_at').eq('account_id', accountId).maybeSingle();
	if (await isWaitingOnMigration(error, 'readTradeReadySave')) return null;
	if (error) throw error;
	if (data === null) return null;
	const { saved, language, saved_at: savedAt } = data;
	return { saved, language, savedAt };
}

/** Whether the account's latest answer to reminders was yes; no answer, or no table yet, is no. */
export async function readWantsReminders(supabase: SupabaseClient, accountId: string): Promise<boolean> {
	const { data, error } = await supabase
		.from('trade_ready_reminder_consents')
		.select('has_asked_for_reminders')
		.eq('account_id', accountId)
		.order('decided_at', { ascending: false })
		.limit(1)
		.maybeSingle();
	if (await isWaitingOnMigration(error, 'readWantsReminders')) return false;
	if (error) throw error;
	return data?.has_asked_for_reminders === true;
}
