import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { daysAgo } from '$lib/data/days';
import { inboundEmailSettings } from '$lib/server/receivedReplies/inboundEmailSettings';
import { readSentEmailPage, type SentEmail } from './resendSentEmails';

const daysResendKeepsAnEmail = 30;
const mostPagesRead = 30;

type Unthreaded = { id: string; toEmail: string; subject: string; sentAt: string };

/** The emails sent while Resend still holds them whose Message-ID is not kept yet, the oldest first. */
async function readUnthreaded(supabase: SupabaseClient): Promise<Unthreaded[]> {
	const sent = supabase.from(approachTables.approaches).select('id, to_email, subject, sent_at').eq('state', approachStates.sent);
	const { data, error } = await sent.is('message_id', null).gte('sent_at', daysAgo(daysResendKeepsAnEmail)).order('sent_at');
	if (error) throw error;
	return data.map((row) => ({ id: row.id as string, toEmail: row.to_email as string, subject: row.subject as string, sentAt: row.sent_at as string }));
}

function isTheEmail(sent: SentEmail, { toEmail, subject }: Unthreaded): boolean {
	const isToTheFirm = sent.to.some((address) => address.toLowerCase() === toEmail.toLowerCase());
	return isToTheFirm && sent.subject === subject;
}

async function keepMessageId(supabase: SupabaseClient, approachId: string, messageId: string): Promise<void> {
	const { error } = await supabase.from(approachTables.approaches).update({ message_id: messageId }).eq('id', approachId);
	if (error) throw error;
}

/** Keeps the Message-ID of every email the page holds, and answers the ones still to find. */
async function keepFromPage(supabase: SupabaseClient, page: SentEmail[], wanted: Unthreaded[]): Promise<Unthreaded[]> {
	const stillWanted: Unthreaded[] = [];
	for (const approach of wanted) {
		const messageId = page.find((sent) => isTheEmail(sent, approach))?.message_id ?? null;
		if (messageId === null) stillWanted.push(approach);
		if (messageId !== null) await keepMessageId(supabase, approach.id, messageId);
	}
	return stillWanted;
}

function isOlderThanAll(lastRead: SentEmail, wanted: Unthreaded[]): boolean {
	const [oldest] = wanted;
	const aMinute = 60_000;
	return Date.parse(lastRead.created_at) < Date.parse(oldest.sentAt) - aMinute;
}

/**
 * Keeps the Message-ID each approach email left with, read from the list Resend holds for 30 days, so a follow-up can
 * answer it in the same thread long after. Answers how many were kept; none until the full access key is set.
 */
export async function keepMessageIds(supabase: SupabaseClient): Promise<number> {
	const settings = inboundEmailSettings();
	if (settings === null) return 0;
	const unthreaded = await readUnthreaded(supabase);
	let wanted = unthreaded;
	let afterId: string | null = null;
	for (let pagesRead = 0; pagesRead < mostPagesRead && wanted.length > 0; pagesRead++) {
		const page = await readSentEmailPage(settings.receivingKey, afterId);
		wanted = await keepFromPage(supabase, page.data, wanted);
		const lastRead = page.data.at(-1);
		const isEveryEmailRead = lastRead === undefined || !page.has_more;
		if (isEveryEmailRead || wanted.length === 0 || isOlderThanAll(lastRead, wanted)) break;
		afterId = lastRead.id;
	}
	return unthreaded.length - wanted.length;
}

async function readMessageId(supabase: SupabaseClient, approachId: string): Promise<string | null> {
	const { data, error } = await supabase.from(approachTables.approaches).select('message_id').eq('id', approachId).maybeSingle();
	if (error) throw error;
	return (data?.message_id ?? null) as string | null;
}

/** The Message-ID one approach email left with, looked for at Resend when it is not kept yet; null when it cannot be found. */
export async function findMessageId(supabase: SupabaseClient, approachId: string): Promise<string | null> {
	const kept = await readMessageId(supabase, approachId);
	if (kept !== null) return kept;
	await keepMessageIds(supabase);
	return readMessageId(supabase, approachId);
}
