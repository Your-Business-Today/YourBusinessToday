import type { SupabaseClient } from '@supabase/supabase-js';
import { exportDownloadName } from './exportDownloadName';
import { exportPartPath, signExportParts } from './organisationExportStorage';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

const exportsTable = 'organisation_data_exports';

/**
 * A download link for each part of the organisation's latest export, the only one whose files are kept, or none when nothing was exported.
 * An export runs in the background, so its links are signed when the manager asks for them, not when it finishes.
 */
export async function signLatestExport(serviceClient: SupabaseClient, organisation: Organisation): Promise<string[]> {
	const { data, error } = await serviceClient
		.from(exportsTable)
		.select('exported_at, storage_folder, part_count')
		.eq('organisation_id', organisation.id)
		.order('exported_at', { ascending: false })
		.limit(1)
		.maybeSingle();
	if (error !== null) throw error;
	if (data === null) return [];
	const partNumbers = Array.from({ length: Number(data.part_count) }, (_, index) => index + 1);
	const partPaths = partNumbers.map((partNumber) => exportPartPath(data.storage_folder as string, partNumber));
	return signExportParts(serviceClient, partPaths, exportDownloadName(organisation.name, data.exported_at as string));
}
