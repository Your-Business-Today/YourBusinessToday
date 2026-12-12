import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { RenewalEntry } from '$lib/data/renewalsRegister/renewalEntry';
import type { RenewalHolder, RenewalKind } from '$lib/data/renewalsRegister/renewalEntryRules';
import type { SupabaseClient } from '@supabase/supabase-js';

const entriesTable = 'renewal_register_entries';
const entryColumns = 'id, kind, title, holder, supplier_name, expires_on, owner_account_id, document_id, renews_id, cleared_at';

/** A row's fields once its owner and document are settled: what is typed for it. */
export type RenewalEntryFields = Omit<RenewalEntry, 'id' | 'renewsId' | 'isCleared'>;

function entryOf(row: Record<string, unknown>): RenewalEntry {
	return {
		id: String(row.id),
		kind: row.kind as RenewalKind,
		title: String(row.title),
		holder: row.holder as RenewalHolder,
		supplierName: String(row.supplier_name),
		expiresOn: String(row.expires_on),
		ownerAccountId: row.owner_account_id === null ? null : String(row.owner_account_id),
		documentId: row.document_id === null ? null : String(row.document_id),
		renewsId: row.renews_id === null ? null : String(row.renews_id),
		isCleared: row.cleared_at !== null
	};
}

export function columnsOf(fields: RenewalEntryFields): Record<string, unknown> {
	return {
		kind: fields.kind,
		title: fields.title,
		holder: fields.holder,
		supplier_name: fields.supplierName,
		expires_on: fields.expiresOn,
		owner_account_id: fields.ownerAccountId,
		document_id: fields.documentId
	};
}

/** Every row of the organisation's register, soonest to expire first; none until migration 0353 has run. */
export async function findRenewalEntries(supabase: SupabaseClient, organisationId: string): Promise<RenewalEntry[]> {
	const { data, error } = await supabase.from(entriesTable).select(entryColumns).eq('organisation_id', organisationId).order('expires_on');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map(entryOf);
}

export async function findRenewalEntry(supabase: SupabaseClient, organisationId: string, entryId: string): Promise<RenewalEntry | null> {
	const { data, error } = await supabase.from(entriesTable).select(entryColumns).eq('organisation_id', organisationId).eq('id', entryId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return entryOf(data);
}

/** Keeps a new row already checked and settled, with who added it, and gives its id. */
export async function keepRenewalEntry(supabase: SupabaseClient, organisationId: string, fields: RenewalEntryFields, accountId: string): Promise<string> {
	const row = { organisation_id: organisationId, ...columnsOf(fields), created_by: accountId };
	const { data, error } = await supabase.from(entriesTable).insert(row).select('id').single();
	if (error) throw error;
	return String(data.id);
}

export async function keepRenewalEntryChanges(supabase: SupabaseClient, organisationId: string, entryId: string, fields: RenewalEntryFields): Promise<void> {
	const { error } = await supabase.from(entriesTable).update(columnsOf(fields)).eq('organisation_id', organisationId).eq('id', entryId);
	if (error) throw error;
}
