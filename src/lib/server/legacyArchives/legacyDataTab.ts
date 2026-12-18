import type { SupabaseClient } from '@supabase/supabase-js';
import { holdsLegacyArchive } from './supabaseArchiveReading';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';
import { isUuid } from '$lib/data/isUuid';

/** Whether a project page shows the Legacy data tab: only when the project keeps an archive the person can see. */
export async function readLegacyDataTabShown(supabase: SupabaseClient, projectId: string): Promise<boolean> {
	if (!isUuid(projectId)) return false;
	try {
		return await holdsLegacyArchive(supabase, projectId);
	} catch (error) {
		if (await isWaitingOnMigration(error, 'readLegacyDataTabShown')) return false;
		throw error;
	}
}
