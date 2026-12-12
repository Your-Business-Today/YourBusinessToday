import { documentOwnerKinds } from '$lib/projectDocuments/documentOwner';
import { findKeptDocument } from '$lib/server/projectDocuments/findProjectDocuments';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { privacyRecordKinds, recordKindNotKept, type PrivacyRecordKind, type PrivacyRecordKindEntry } from '$lib/data/privacyNotice/privacyRecordKinds';
import type { KeptDocument } from '$lib/projectDocuments/projectDocument';
import type { SupabaseClient } from '@supabase/supabase-js';

export const privacyTables = { recordKinds: 'privacy_record_kinds', notices: 'organisation_privacy_notices' } as const;

/** What the organisation says of every kind of record, a kind it has not said reading as not kept; none kept until migration 0357 has run. */
export async function findPrivacyRecordKinds(supabase: SupabaseClient, organisationId: string): Promise<PrivacyRecordKindEntry[]> {
	const { data, error } = await supabase.from(privacyTables.recordKinds).select('record_kind, is_kept, retention, shared_with').eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return privacyRecordKinds.map(recordKindNotKept);
	if (error) throw error;
	return privacyRecordKinds.map((recordKind) => {
		const row = data.find((candidate) => candidate.record_kind === recordKind);
		if (row === undefined) return recordKindNotKept(recordKind);
		return { recordKind: recordKind as PrivacyRecordKind, isKept: Boolean(row.is_kept), retention: String(row.retention), sharedWith: String(row.shared_with) };
	});
}

export async function keepPrivacyRecordKinds(supabase: SupabaseClient, organisationId: string, entries: PrivacyRecordKindEntry[], accountId: string): Promise<void> {
	const updatedAt = new Date().toISOString();
	const rows = entries.map((entry) => ({ organisation_id: organisationId, record_kind: entry.recordKind, is_kept: entry.isKept, retention: entry.retention, shared_with: entry.sharedWith, updated_by: accountId, updated_at: updatedAt }));
	const { error } = await supabase.from(privacyTables.recordKinds).upsert(rows);
	if (error) throw error;
}

/** The organisation's privacy notice document, once a version has been kept. */
export async function findPrivacyNoticeDocument(supabase: SupabaseClient, organisationId: string): Promise<KeptDocument | null> {
	const { data, error } = await supabase.from(privacyTables.notices).select('document_id').eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	if (data === null) return null;
	const owner = { kind: documentOwnerKinds.organisation, id: organisationId };
	return findKeptDocument(supabase, owner, String(data.document_id));
}

export async function keepPrivacyNoticeDocument(supabase: SupabaseClient, organisationId: string, documentId: string): Promise<void> {
	const { error } = await supabase.from(privacyTables.notices).upsert({ organisation_id: organisationId, document_id: documentId });
	if (error) throw error;
}
