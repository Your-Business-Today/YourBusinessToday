import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { mailAddressOf, type MailHandle } from '$lib/data/mailHandles/mailHandleRules';

export const mailHandlesTable = 'organisation_mail_handles';
const handleColumns = 'organisation_id, handle, chosen_at';
const uniqueViolation = '23505';

type HandleRow = { organisation_id: string; handle: string; chosen_at: string };

/** What a write answers when another organisation holds the handle already. */
export const handleTaken = 'taken';

/** The handle as written, or that another organisation holds it. */
export type HandleWritten = MailHandle | typeof handleTaken;

function toMailHandle(row: HandleRow): MailHandle {
	return { organisationId: row.organisation_id, handle: row.handle, address: mailAddressOf(row.handle), chosenAt: row.chosen_at };
}

function writtenFrom(answer: { data: unknown; error: { code?: string } | null }): HandleWritten {
	const { data, error } = answer;
	if (error?.code === uniqueViolation) return handleTaken;
	if (error) throw error;
	return toMailHandle(data as HandleRow);
}

/** The handle the organisation chose, or null while it has none. */
export async function readMailHandle(supabase: SupabaseClient, organisationId: string): Promise<MailHandle | null> {
	const { data, error } = await supabase.from(mailHandlesTable).select(handleColumns).eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return data === null ? null : toMailHandle(data as HandleRow);
}

/** The organisation holding a handle, or null when nobody does. */
export async function findHandleOrganisationId(supabase: SupabaseClient, handle: string): Promise<string | null> {
	const { data, error } = await supabase.from(mailHandlesTable).select('organisation_id').eq('handle', handle).maybeSingle();
	if (error) throw error;
	return (data as { organisation_id: string } | null)?.organisation_id ?? null;
}

export async function insertMailHandle(supabase: SupabaseClient, organisationId: string, handle: string, accountId: string): Promise<HandleWritten> {
	const row = { organisation_id: organisationId, handle, chosen_by_account_id: accountId };
	return writtenFrom(await supabase.from(mailHandlesTable).insert(row).select(handleColumns).single());
}

export async function updateMailHandle(supabase: SupabaseClient, organisationId: string, handle: string, accountId: string): Promise<HandleWritten> {
	const changed = { handle, chosen_by_account_id: accountId, chosen_at: new Date().toISOString() };
	return writtenFrom(await supabase.from(mailHandlesTable).update(changed).eq('organisation_id', organisationId).select(handleColumns).single());
}
