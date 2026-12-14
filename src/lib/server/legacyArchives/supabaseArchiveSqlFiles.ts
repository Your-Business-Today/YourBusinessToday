import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedSqlFileColumns, parseArchivedSqlFile, type ArchivedSqlFile } from './archivedFileRecord';

const sqlFilesTable = 'legacy_archive_sql_files';

/** The kept SQL files of the archives given, by name. */
export async function readSqlFilesOf(supabase: SupabaseClient, archiveIds: string[]): Promise<ArchivedSqlFile[]> {
	if (archiveIds.length === 0) return [];
	const { data, error } = await supabase.from(sqlFilesTable).select(archivedSqlFileColumns).in('archive_id', archiveIds).order('file_name');
	if (error !== null) throw error;
	return (data ?? []).map(parseArchivedSqlFile);
}

/** The kept SQL file with that id, when the person asking can reach its project. */
export async function readArchivedSqlFile(supabase: SupabaseClient, sqlFileId: string): Promise<ArchivedSqlFile | null> {
	const { data, error } = await supabase.from(sqlFilesTable).select(archivedSqlFileColumns).eq('id', sqlFileId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseArchivedSqlFile(data);
}
