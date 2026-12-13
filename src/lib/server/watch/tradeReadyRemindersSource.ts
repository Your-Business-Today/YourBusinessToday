import { remindOfTradeReadyDates } from '$lib/server/tradeReady/remindOfTradeReadyDates';
import type { WatchSource } from './watchSource';

export const tradeReadyRemindersSourceName = 'trade_ready_reminders';

/** Knocked by Vercel's crons each morning: emails each person who asked for Trade Ready reminders the day before each of their dates. */
export const tradeReadyRemindersSource: WatchSource = {
	name: tradeReadyRemindersSourceName,
	summary: 'emails each person who agreed to Trade Ready reminders the day before their CIS statement and tax dates, once per date',
	run: (supabase) => remindOfTradeReadyDates(supabase)
};
