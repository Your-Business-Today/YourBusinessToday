import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

const choicesTable = 'morning_brief_emails';
const notChosen = false;

/** One reader of one organisation's brief: the pair a choice to get it by email is kept for. */
export type BriefReader = { organisationId: string; accountId: string };

/** A reader who chose the brief by email, and the UK date it last went to them. */
export type BriefEmailReader = BriefReader & { lastSentOn: string | null };

type ChoiceRow = { organisation_id: string; account_id: string; last_sent_on: string | null };

/** Whether the reader chose to get the brief by email; no until the table exists. */
export async function readBriefEmailChoice(supabase: SupabaseClient, reader: BriefReader): Promise<boolean> {
	const { data, error } = await supabase
		.from(choicesTable)
		.select('is_chosen')
		.eq('organisation_id', reader.organisationId)
		.eq('account_id', reader.accountId)
		.maybeSingle();
	if (isSchemaNotYetMigrated(error)) return notChosen;
	if (error) throw error;
	return data?.is_chosen === true;
}

/** Keeps the reader's choice: yes from tomorrow's run, no stops the email and keeps the row as the record. */
export async function saveBriefEmailChoice(supabase: SupabaseClient, reader: BriefReader, isChosen: boolean): Promise<void> {
	const row = { organisation_id: reader.organisationId, account_id: reader.accountId, is_chosen: isChosen, chosen_at: new Date().toISOString() };
	const { error } = await supabase.from(choicesTable).upsert(row, { onConflict: 'organisation_id,account_id' });
	if (error) throw error;
}

/** Every reader of every organisation who chose the brief by email. */
export async function readBriefEmailReaders(supabase: SupabaseClient): Promise<BriefEmailReader[]> {
	const { data, error } = await supabase.from(choicesTable).select('organisation_id, account_id, last_sent_on').eq('is_chosen', true);
	if (error) throw error;
	return ((data ?? []) as ChoiceRow[]).map((row) => ({ organisationId: row.organisation_id, accountId: row.account_id, lastSentOn: row.last_sent_on }));
}

/** Keeps the day the brief went to the reader, so the morning's later knocks send it nothing more. */
export async function recordBriefSent(supabase: SupabaseClient, reader: BriefReader, sentOn: string): Promise<void> {
	const { error } = await supabase
		.from(choicesTable)
		.update({ last_sent_on: sentOn })
		.eq('organisation_id', reader.organisationId)
		.eq('account_id', reader.accountId);
	if (error) throw error;
}
