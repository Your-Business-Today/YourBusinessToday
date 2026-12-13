import type { SupabaseClient } from '@supabase/supabase-js';
import { LegacyArchiveFileLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { archivedFileColumns, archivedFolderColumns, parseArchivedFile, parseArchivedFolder, type ArchivedFile, type ArchivedFolder } from './archivedFileRecord';

/** A container of the archive, with the number of files it holds. */
export type ArchivedContainer = { archiveId: string; container: string; fileCount: number };

/** One page of the files in a folder, and how many it holds in all. */
export type ArchivedFilesPage = { files: ArchivedFile[]; fileCount: number };

/** Where a folder sits: its archive, its container and its path in it, '' at the top. */
export type FolderPlace = { archiveId: string; container: string; folderPath: string };

const views = { containers: 'legacy_archive_containers', folders: 'legacy_archive_folders' } as const;
const filesTable = 'legacy_archive_files';

/** The containers of the archives given, by name, each with its file count. */
export async function readContainersOf(supabase: SupabaseClient, archiveIds: string[]): Promise<ArchivedContainer[]> {
	if (archiveIds.length === 0) return [];
	const { data, error } = await supabase.from(views.containers).select('archive_id, container, file_count').in('archive_id', archiveIds).order('container');
	if (error !== null) throw error;
	return (data ?? []).map((row) => ({ archiveId: String(row.archive_id), container: String(row.container), fileCount: Number(row.file_count) }));
}

/** The folders directly inside a folder, by name. */
export async function readFoldersIn(supabase: SupabaseClient, place: FolderPlace): Promise<ArchivedFolder[]> {
	const { data, error } = await supabase
		.from(views.folders)
		.select(archivedFolderColumns)
		.eq('archive_id', place.archiveId)
		.eq('container', place.container)
		.eq('parent_path', place.folderPath)
		.order('folder_name')
		.range(0, LegacyArchiveFileLimits.mostFoldersListed - 1);
	if (error !== null) throw error;
	return (data ?? []).map(parseArchivedFolder);
}

/** One page of the files directly inside a folder, by name. */
export async function readFilesIn(supabase: SupabaseClient, place: FolderPlace, pageNumber: number): Promise<ArchivedFilesPage> {
	const { filesPerPage } = LegacyArchiveFileLimits;
	const firstPlace = (pageNumber - 1) * filesPerPage;
	const { data, error, count } = await supabase
		.from(filesTable)
		.select(archivedFileColumns, { count: 'exact' })
		.eq('archive_id', place.archiveId)
		.eq('container', place.container)
		.eq('folder_path', place.folderPath)
		.order('file_path')
		.range(firstPlace, firstPlace + filesPerPage - 1);
	if (error !== null) throw error;
	return { files: (data ?? []).map(parseArchivedFile), fileCount: count ?? 0 };
}

/** The stored file with that id, when the person asking can reach its project. */
export async function readArchivedFile(supabase: SupabaseClient, fileId: string): Promise<ArchivedFile | null> {
	const { data, error } = await supabase.from(filesTable).select(archivedFileColumns).eq('id', fileId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseArchivedFile(data);
}

/** The archive's stored files kept under any of the paths given, in whichever container. */
export async function readFilesAtPaths(supabase: SupabaseClient, archiveId: string, filePaths: string[]): Promise<ArchivedFile[]> {
	if (filePaths.length === 0) return [];
	const { data, error } = await supabase.from(filesTable).select(archivedFileColumns).eq('archive_id', archiveId).in('file_path', filePaths);
	if (error !== null) throw error;
	return (data ?? []).map(parseArchivedFile);
}
