import type { SupabaseClient } from '@supabase/supabase-js';
import { fileNamedBy, fileReferencesIn } from '$lib/legacyArchives/fileReferences';
import { readFilesAtPaths } from './supabaseArchiveFiles';
import type { ArchiveRow } from './archiveTableRecord';
import type { ArchivedFile } from './archivedFileRecord';

/** The stored files a row's fields name, by the column that names each. */
export async function readFilesNamedByRow(supabase: SupabaseClient, archiveId: string, row: ArchiveRow): Promise<Record<string, ArchivedFile>> {
	const values = Object.entries(row.fields);
	const paths = values.flatMap(([, value]) => fileReferencesIn(value).map(({ filePath }) => filePath));
	const files = await readFilesAtPaths(supabase, archiveId, [...new Set(paths)]);
	const named = values.flatMap(([column, value]) => columnNamingFile(column, fileNamedBy(value, files)));
	return Object.fromEntries(named);
}

function columnNamingFile(column: string, file: ArchivedFile | null): [string, ArchivedFile][] {
	if (file === null) return [];
	return [[column, file]];
}
