import { emailDeliveries } from '$lib/data/emailDelivery';
import { remindersDueTomorrow } from '$lib/data/tradeReady/account/remindersDue';
import { ukToday } from '$lib/data/ukClock';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { readTradeReadySave } from './readTradeReadyAccount';
import type { TradeReadySave } from '$lib/data/tradeReady/account/tradeReadyAccount';
import { findAccountsWantingReminders, keepRemindersSent, remindersNotYetSent } from './tradeReadyReminderAccounts';
import { tradeReadyReminderEmail } from './tradeReadyReminderEmail';
import type { ChecklistAnswers } from '$lib/data/tradeReady/checklistAnswers';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Emails each person who asked for reminders, the day before each of their dates, once per date. */
export async function remindOfTradeReadyDates(supabase: SupabaseClient): Promise<WatchOutcome> {
	const today = dateOf(ukToday());
	const accountIds = await findAccountsWantingReminders(supabase);
	let remindersSent = 0;
	for (const accountId of accountIds) remindersSent += await remindAccount(supabase, accountId, today);
	const note = `Emailed ${remindersSent} Trade Ready reminders; ${accountIds.length} people have asked for them.`;
	return { rowsWritten: remindersSent, resumeMarker: new Date().toISOString(), note, isFinished: true };
}

async function remindAccount(supabase: SupabaseClient, accountId: string, today: Date): Promise<number> {
	const save = await readTradeReadySave(supabase, accountId);
	if (save === null) return 0;
	const dueTomorrow = remindersDueTomorrow(today, answersIn(save));
	if (dueTomorrow.length === 0) return 0;
	const unsent = await remindersNotYetSent(supabase, accountId, dueTomorrow);
	const email = await emailOf(supabase, accountId);
	if (unsent.length === 0 || email === null) return 0;
	const delivery = await sendTransactionalEmail(tradeReadyReminderEmail(email, unsent, save.language));
	if (delivery !== emailDeliveries.sent) return 0;
	await keepRemindersSent(supabase, accountId, unsent);
	return unsent.length;
}

function answersIn({ saved }: TradeReadySave): ChecklistAnswers {
	const { answers } = saved;
	const isAnswers = typeof answers === 'object' && answers !== null;
	return isAnswers ? (answers as ChecklistAnswers) : {};
}

async function emailOf(supabase: SupabaseClient, accountId: string): Promise<string | null> {
	const { auth } = supabase;
	const { data, error } = await auth.admin.getUserById(accountId);
	if (error) throw error;
	const { user } = data;
	return user?.email ?? null;
}

function dateOf(isoDate: string): Date {
	const [year, month, day] = isoDate.split('-').map(Number);
	return new Date(year, month - 1, day);
}
