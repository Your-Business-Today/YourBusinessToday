import type { SupabaseClient } from '@supabase/supabase-js';
import { legacyArchiveColumns, parseLegacyArchive, type LegacyArchive } from './legacyArchiveRecord';
import type { ArchiveStarter } from './legacyArchiveStore';
import type { ArchiveStartGiven } from '$lib/legacyArchives/validateArchiveStart';

const legacyArchivesTable = 'legacy_archives';
const uniqueViolation = '23505';

/** The archive already begun on the project for the same export, if any. */
export async function findArchiveOf(supabase: SupabaseClient, projectId: string, given: ArchiveStartGiven): Promise<LegacyArchive | null> {
	const { data, error } = await supabase
		.from(legacyArchivesTable)
		.select(legacyArchiveColumns)
		.eq('project_id', projectId)
		.eq('source_system', given.sourceSystem)
		.eq('export_reference', given.exportReference)
		.maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseLegacyArchive(data);
}

/** Begins the archive under the person asking; null when the same export was begun by someone else a moment before. */
export async function insertArchiveFor(supabase: SupabaseClient, starter: ArchiveStarter, given: ArchiveStartGiven): Promise<LegacyArchive | null> {
	const row = {
		project_id: starter.projectId,
		source_system: given.sourceSystem,
		export_reference: given.exportReference,
		export_built_at: given.exportBuiltAt,
		loaded_by: starter.accountId
	};
	const { data, error } = await supabase.from(legacyArchivesTable).insert(row).select(legacyArchiveColumns).single();
	if (error?.code === uniqueViolation) return null;
	if (error !== null) throw error;
	return parseLegacyArchive(data);
}

/** The archive with that id, when the person asking can reach its project. */
export async function readArchiveById(supabase: SupabaseClient, archiveId: string): Promise<LegacyArchive | null> {
	const { data, error } = await supabase.from(legacyArchivesTable).select(legacyArchiveColumns).eq('id', archiveId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseLegacyArchive(data);
}
