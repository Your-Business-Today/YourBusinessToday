import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { DiscussionKind } from '$lib/data/approachDiscussion/discussionRules';
import type { ReplacedWording } from '$lib/data/approachDiscussion/discussionMessage';

export const discussionTable = 'approach_discussion_messages';

const waitingToGo = [approachStates.drafted, approachStates.failed];
const messageColumns = 'id, kind, body, posted_via, author_account_id, replaced_subject, replaced_body, created_at';

/** Who is speaking and by which door: a person on the Pipeline, or their Claude through the connector. */
export type Speaker = { accountId: string; postedVia: 'site' | 'claude' };

/** A message to keep on an email: what it is, what it says, and the wording a rewrite replaced. */
export type MessageToKeep = { approachId: string; kind: DiscussionKind; body: string; replaced: ReplacedWording | null };

export async function insertMessage(supabase: SupabaseClient, message: MessageToKeep, speaker: Speaker): Promise<void> {
	const { approachId, kind, body, replaced } = message;
	const said = { approach_id: approachId, kind, body: body.trim(), posted_via: speaker.postedVia, author_account_id: speaker.accountId };
	const wording = { replaced_subject: replaced?.subject ?? null, replaced_body: replaced?.body ?? null };
	const { error } = await supabase.from(discussionTable).insert({ ...said, ...wording });
	if (error) throw error;
}

/** The rows of one email's discussion, the oldest first; none until the table exists. */
export async function readMessageRows(supabase: SupabaseClient, approachId: string): Promise<Record<string, unknown>[]> {
	const { data, error } = await supabase.from(discussionTable).select(messageColumns).eq('approach_id', approachId).order('created_at');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data;
}

/** An email waiting to go, with the wording it holds now and the address it goes to. */
export type WaitingEmail = { approachId: string; wording: ReplacedWording; toEmail: string };

/** The email waiting to go to any of the firms named, the latest written; null when none waits. */
export async function findWaitingEmail(supabase: SupabaseClient, companyNumbers: string[]): Promise<WaitingEmail | null> {
	const waiting = supabase.from(approachTables.approaches).select('id, subject, body, to_email').in('company_number', companyNumbers).in('state', waitingToGo);
	const { data, error } = await waiting.order('drafted_at', { ascending: false }).limit(1).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { approachId: data.id as string, wording: { subject: data.subject as string, body: data.body as string }, toEmail: data.to_email as string };
}

/** The wording one email waiting to go holds now; null when it has gone or been taken out. */
export async function findWordingBefore(supabase: SupabaseClient, approachId: string): Promise<ReplacedWording | null> {
	const { data, error } = await supabase.from(approachTables.approaches).select('subject, body').eq('id', approachId).in('state', waitingToGo).maybeSingle();
	if (error) throw error;
	return data === null ? null : { subject: data.subject as string, body: data.body as string };
}
