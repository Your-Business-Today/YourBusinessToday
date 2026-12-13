import { validateTradeReadyLanguage } from '$lib/data/tradeReady/account/tradeReadySaveRules';
import { isLanguage, wordingIn } from '$lib/data/tradeReady/wording/languages';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Records the person's yes or no to reminders with the words they were shown, in their language; the reason it was refused, or null once recorded. */
export async function setTradeReadyRemindersFor(supabase: SupabaseClient, accountId: string, hasAskedForReminders: boolean, language: unknown): Promise<string | null> {
	if (!isLanguage(language)) return validateTradeReadyLanguage(language);
	const { account } = wordingIn[language];
	const answer = { account_id: accountId, has_asked_for_reminders: hasAskedForReminders, wording: account.remindersConsent, language };
	const { error } = await supabase.from('trade_ready_reminder_consents').insert(answer);
	if (error) throw error;
	return null;
}
