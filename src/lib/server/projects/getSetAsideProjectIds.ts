import { idBatches } from '$lib/server/schema/idBatches';
import { onHoldProjectStatus, unworkedProjectStatuses, type ProjectStatus } from '$lib/data/projectStatus';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Which of these projects are on hold or closed. */
export async function getSetAsideProjectIds(supabase: SupabaseClient, projectIds: string[]): Promise<string[]> {
	return readProjectIdsWithStatus(supabase, projectIds, unworkedProjectStatuses);
}

/** Which of these projects are on hold. */
export async function getOnHoldProjectIds(supabase: SupabaseClient, projectIds: string[]): Promise<string[]> {
	return readProjectIdsWithStatus(supabase, projectIds, [onHoldProjectStatus]);
}

async function readProjectIdsWithStatus(
	supabase: SupabaseClient,
	projectIds: string[],
	statuses: readonly ProjectStatus[]
): Promise<string[]> {
	const batches = await Promise.all(idBatches(projectIds).map((batch) => readStatusAmong(supabase, batch, statuses)));
	return batches.flat();
}

async function readStatusAmong(supabase: SupabaseClient, projectIds: string[], statuses: readonly ProjectStatus[]): Promise<string[]> {
	const { data, error } = await supabase.from('projects').select('id').in('id', projectIds).in('status', [...statuses]);
	if (error !== null) throw error;
	return (data ?? []).map((row) => row.id as string);
}
