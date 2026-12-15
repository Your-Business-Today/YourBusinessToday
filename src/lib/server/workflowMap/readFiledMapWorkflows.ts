import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { MapWorkflow } from '$lib/data/workflowMap/workflowMap';

/** A version's workflows in the order they were filed; none until migration 0461 has run. */
export async function readFiledMapWorkflows(supabase: SupabaseClient, versionId: string): Promise<MapWorkflow[]> {
	const { data, error } = await supabase
		.from('workflow_map_workflows')
		.select('workflow_key, name, started_by, outcome, station_keys')
		.eq('version_id', versionId)
		.order('position');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map((row) => ({
		key: String(row.workflow_key),
		name: String(row.name),
		startedBy: String(row.started_by),
		outcome: String(row.outcome),
		stationKeys: (row.station_keys as string[]) ?? []
	}));
}
