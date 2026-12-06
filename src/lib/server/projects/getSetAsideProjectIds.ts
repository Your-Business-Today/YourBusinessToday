import { idBatches } from '$lib/server/schema/idBatches';
import { unworkedProjectStatuses } from '$lib/data/projectStatus';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Which of these projects are on hold or closed. */
export async function getSetAsideProjectIds(supabase: SupabaseClient, projectIds: string[]): Promise<string[]> {
	const batches = await Promise.all(idBatches(projectIds).map((batch) => readSetAsideAmong(supabase, batch)));
	return batches.flat();
}

async function readSetAsideAmong(supabase: SupabaseClient, projectIds: string[]): Promise<string[]> {
	const { data, error } = await supabase.from('projects').select('id').in('id', projectIds).in('status', [...unworkedProjectStatuses]);
	if (error !== null) throw error;
	return (data ?? []).map((row) => row.id as string);
}
