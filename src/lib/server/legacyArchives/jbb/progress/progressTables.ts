import type { SupabaseClient } from '@supabase/supabase-js';
import { fileNamedBy, fileReferencesIn } from '$lib/legacyArchives/fileReferences';
import { readArchivedTableRows } from '../../supabaseArchivedTableRows';
import { readFilesAtPaths } from '../../supabaseArchiveFiles';

/** The export's tables the progress pages read, by the names the portal's export gave them. */
export const ProgressTables = {
	updates: 'ProgressUpdates',
	photos: 'ProgressPhotos',
	reports: 'ProgressReports',
	reportSelections: 'ProgressReportSelections',
	onSite: 'ProgressUpdateOnSite',
	workers: 'Workers',
	sitePhotos: 'SitePhotos'
} as const;

/** Every row of one of the export's tables, as its fields. */
export async function readFieldsOf(supabase: SupabaseClient, archiveId: string, tableName: string): Promise<Record<string, string>[]> {
	const rows = await readArchivedTableRows(supabase, archiveId, tableName);
	return rows.map(({ fields }) => fields);
}

/** The archive's stored file each stored-file reference names, by the reference; a reference with no kept file is left out. */
export async function readFileIdsOf(supabase: SupabaseClient, archiveId: string, blobRefs: string[]): Promise<Map<string, string>> {
	const paths = blobRefs.flatMap((blobRef) => fileReferencesIn(blobRef).map(({ filePath }) => filePath));
	const files = await readFilesAtPaths(supabase, archiveId, [...new Set(paths)]);
	const named = blobRefs.map((blobRef) => [blobRef, fileNamedBy(blobRef, files)?.id] as const);
	return new Map(named.filter((pair): pair is readonly [string, string] => pair[1] !== undefined));
}
