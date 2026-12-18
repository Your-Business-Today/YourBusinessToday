import { versionColumns, type MapVersionAnswer } from './mapVersionColumns';
import { readMapContents } from './readMapContents';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { MapStage, WorkflowMapVersion } from '$lib/data/workflowMap/workflowMap';

/** The latest filed version of an organisation's Before or After map, whole; none before its first filing. */
export async function readLatestWorkflowMap(
	supabase: SupabaseClient,
	organisationId: string,
	stage: MapStage
): Promise<WorkflowMapVersion | null> {
	const latest = supabase
		.from('workflow_map_versions')
		.select(versionColumns)
		.eq('organisation_id', organisationId)
		.eq('stage', stage)
		.order('version_number', { ascending: false })
		.limit(1)
		.maybeSingle();
	const { data, error } = (await latest) as MapVersionAnswer;
	if (error) throw error;
	if (data === null) return null;
	return readMapContents(supabase, data);
}
