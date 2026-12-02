import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { whyNotSendingAt } from '$lib/data/salesScoreboard/scoreboardSendingTime';
import { lastWholeWeekBefore } from '$lib/data/salesScoreboard/scoreboardWeek';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import { readSalesScoreboard } from './readSalesScoreboard';
import { readScoreboardRecipients } from './scoreboardRecipients';
import { readYbtOrganisationId } from './readYbtOrganisation';
import { recordScoreboardSent, wasScoreboardSent } from './scoreboardSendingRecord';
import { scoreboardEmailOf } from './scoreboardEmail';
import { weekInWords } from '$lib/data/salesScoreboard/scoreboardWeekWords';
import type { SalesScoreboard } from '$lib/data/salesScoreboard/salesScoreboard';

/** What a knock did: how many directors were emailed, and a sentence for the run log. */
export type ScoreboardSending = { sentCount: number; note: string };

async function emailEach(scoreboard: SalesScoreboard, recipients: string[]): Promise<number> {
	const deliveries = await Promise.all(recipients.map((to) => sendTransactionalEmail(scoreboardEmailOf(scoreboard, to))));
	return deliveries.filter((delivery) => delivery === emailDeliveries.sent).length;
}

async function sendWeek(supabase: SupabaseClient, scoreboard: SalesScoreboard): Promise<ScoreboardSending> {
	const { week } = scoreboard;
	const words = weekInWords(week);
	const recipients = await readScoreboardRecipients(supabase, await readYbtOrganisationId(supabase));
	if (recipients.length === 0) return { sentCount: 0, note: `The scoreboard for ${words} has no one to go to: no director sits on YBT's board with an account.` };
	const sentCount = await emailEach(scoreboard, recipients);
	if (sentCount === 0) return { sentCount, note: `The scoreboard for ${words} did not go to any director, so the next knock tries again.` };
	await recordScoreboardSent(supabase, week.monday, sentCount);
	return { sentCount, note: `The scoreboard for ${words} went to ${sentCount} of ${recipients.length} directors.` };
}

/** On a Monday morning, emails the directors last week's scoreboard once; any other knock says why it sent nothing. */
export async function sendDueSalesScoreboard(supabase: SupabaseClient, now: Date): Promise<ScoreboardSending> {
	const reason = whyNotSendingAt(now);
	if (reason !== null) return { sentCount: 0, note: reason };
	const week = lastWholeWeekBefore(now);
	const isSentAlready = await wasScoreboardSent(supabase, week.monday);
	if (isSentAlready) return { sentCount: 0, note: `The scoreboard for the week of ${week.monday} has gone already.` };
	return sendWeek(supabase, await readSalesScoreboard(supabase, week));
}
