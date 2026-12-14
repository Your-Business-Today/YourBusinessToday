import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { ReminderDue } from '$lib/data/tradeReady/account/remindersDue';
import type { SupabaseClient } from '@supabase/supabase-js';

type ReminderAnswer = { account_id: string; has_asked_for_reminders: boolean };

/** Every account whose latest answer to reminders is yes; an account that said yes and then no is left out. */
export async function findAccountsWantingReminders(supabase: SupabaseClient): Promise<string[]> {
	const { data, error } = await supabase
		.from('trade_ready_reminder_consents')
		.select('account_id, has_asked_for_reminders')
		.order('decided_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const latestAnswers = new Map<string, boolean>();
	for (const { account_id: accountId, has_asked_for_reminders: hasAskedForReminders } of (data ?? []) as ReminderAnswer[]) {
		if (!latestAnswers.has(accountId)) latestAnswers.set(accountId, hasAskedForReminders);
	}
	return [...latestAnswers].filter(([, hasAskedForReminders]) => hasAskedForReminders).map(([accountId]) => accountId);
}

/** The reminders not yet emailed to the account, so a second knock on the same day sends nothing twice. */
export async function remindersNotYetSent(supabase: SupabaseClient, accountId: string, reminders: ReminderDue[]): Promise<ReminderDue[]> {
	const keys = reminders.map(({ key }) => key);
	const { data, error } = await supabase.from('trade_ready_reminders_sent').select('reminder_key').eq('account_id', accountId).in('reminder_key', keys);
	if (error) throw error;
	const sentKeys = new Set((data ?? []).map(({ reminder_key: reminderKey }) => reminderKey));
	return reminders.filter(({ key }) => !sentKeys.has(key));
}

/** Notes each reminder as emailed to the account, once. */
export async function keepRemindersSent(supabase: SupabaseClient, accountId: string, reminders: ReminderDue[]): Promise<void> {
	const rows = reminders.map(({ key, dueOn }) => ({ account_id: accountId, reminder_key: key, due_on: dueOn }));
	const { error } = await supabase.from('trade_ready_reminders_sent').upsert(rows, { onConflict: 'account_id,reminder_key', ignoreDuplicates: true });
	if (error) throw error;
}
