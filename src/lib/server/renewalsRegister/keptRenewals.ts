import { columnsOf, type RenewalEntryFields } from './keptRenewalEntries';
import type { SupabaseClient } from '@supabase/supabase-js';

const entriesTable = 'renewal_register_entries';
const uniqueViolation = '23505';

/** Keeps the row that renews another, naming it; null when that row was renewed already, by this or another press. */
export async function keepRenewal(supabase: SupabaseClient, organisationId: string, renewedId: string, fields: RenewalEntryFields, accountId: string): Promise<string | null> {
	const row = { organisation_id: organisationId, ...columnsOf(fields), renews_id: renewedId, created_by: accountId };
	const { data, error } = await supabase.from(entriesTable).insert(row).select('id').single();
	if (error?.code === uniqueViolation) return null;
	if (error) throw error;
	return String(data.id);
}

/** Clears the rows from the register, keeping them, with who cleared them; a row already cleared keeps when it was. */
export async function keepEntriesCleared(supabase: SupabaseClient, organisationId: string, entryIds: string[], accountId: string): Promise<void> {
	const cleared = { cleared_at: new Date().toISOString(), cleared_by: accountId };
	const { error } = await supabase.from(entriesTable).update(cleared).eq('organisation_id', organisationId).in('id', entryIds).is('cleared_at', null);
	if (error) throw error;
}
