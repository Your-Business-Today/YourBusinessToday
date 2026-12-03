import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { AddedText, ContextFileGiven } from '$lib/data/prospectContext/contextRules';
import type { ContextItem } from '$lib/data/prospectContext/contextItem';
import type { StoredFile } from '$lib/server/projects/attachmentRecord';

export const contextTable = 'prospect_context';

const contextColumns = 'id, company_number, kind, body, filename, added_at, read_at';

function parseContextRow(row: Record<string, unknown>): ContextItem {
	return {
		id: row.id as string,
		companyNumber: row.company_number as string,
		kind: row.kind as ContextItem['kind'],
		body: row.body as string,
		filename: (row.filename as string | null) ?? null,
		addedAt: row.added_at as string,
		readAt: (row.read_at as string | null) ?? null
	};
}

export async function insertContextText(supabase: SupabaseClient, companyNumber: string, text: AddedText, addedBy: string): Promise<void> {
	const { error } = await supabase.from(contextTable).insert({ company_number: companyNumber, kind: text.kind, body: text.body, added_by: addedBy });
	if (error) throw error;
}

/** A kept file: its row names where it lies, and body says what it shows, or its name when nobody said. */
export type ContextFileRow = { id: string; companyNumber: string; file: ContextFileGiven; storagePath: string; body: string; addedBy: string };

export async function insertContextFile(supabase: SupabaseClient, row: ContextFileRow): Promise<void> {
	const { file } = row;
	const columns = { id: row.id, company_number: row.companyNumber, kind: 'file', body: row.body, added_by: row.addedBy };
	const stored = { filename: file.filename, mime_type: file.mimeType, byte_count: file.byteCount, storage_path: row.storagePath };
	const { error } = await supabase.from(contextTable).insert({ ...columns, ...stored });
	if (error) throw error;
}

/** Everything added to the firm, the oldest first. */
export async function readFirmContext(supabase: SupabaseClient, companyNumber: string): Promise<ContextItem[]> {
	const { data, error } = await supabase.from(contextTable).select(contextColumns).eq('company_number', companyNumber).order('added_at');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map(parseContextRow);
}

/** Marks what a Claude has read and filed, all of the firm's unread items when no ids are named; answers how many. */
export async function markContextRead(supabase: SupabaseClient, companyNumber: string, ids: string[] | null): Promise<number> {
	const unread = supabase.from(contextTable).update({ read_at: new Date().toISOString() }).eq('company_number', companyNumber).is('read_at', null);
	const query = ids === null ? unread : unread.in('id', ids);
	const { data, error } = await query.select('id');
	if (error) throw error;
	return data.length;
}

/** Where one kept file lies, or null when the firm holds no such file. */
export async function findContextFile(supabase: SupabaseClient, companyNumber: string, id: string): Promise<StoredFile | null> {
	const query = supabase.from(contextTable).select('id, storage_path, filename, mime_type, byte_count').eq('company_number', companyNumber).eq('id', id);
	const { data, error } = await query.not('storage_path', 'is', null).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { id: data.id as string, storagePath: data.storage_path as string, filename: data.filename as string, mimeType: data.mime_type as string, byteCount: Number(data.byte_count) };
}
