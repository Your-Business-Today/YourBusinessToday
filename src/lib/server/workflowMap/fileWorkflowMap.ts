import { sourceKindWhenUnnamed, type SourceKind } from '$lib/data/sourceKind';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { WorkflowMapDraft } from '$lib/data/workflowMap/workflowMap';

export type MapFiling = { organisationId: string; recordedBy: string; draft: WorkflowMapDraft; sourceKind: SourceKind };

const filingFunctions = {
	mapAlone: 'file_workflow_map',
	mapWithWorkflows: 'file_workflow_map_with_workflows',
	mapFromSource: 'file_workflow_map_from_source'
} as const;

/**
 * Files the next numbered version of an organisation's Before or After map, whole, and says which number it took.
 * A version that names workflows is filed by the function migration 0461 adds, and one drawn from anywhere but the
 * organisation's own systems by the function migration 0470 adds, each in the same transaction as its map.
 */
export async function fileWorkflowMap(supabase: SupabaseClient, filing: MapFiling): Promise<number> {
	const { organisationId, recordedBy, draft, sourceKind } = filing;
	const filed = { target_organisation: organisationId, recorder: recordedBy, map: draft };
	const isFromOwnSystems = sourceKind === sourceKindWhenUnnamed;
	const { data, error } = isFromOwnSystems
		? await supabase.rpc(functionForOwnSystems(draft), filed)
		: await supabase.rpc(filingFunctions.mapFromSource, { ...filed, kind_of_source: sourceKind });
	if (error) throw error;
	return Number(data);
}

function functionForOwnSystems(draft: WorkflowMapDraft): string {
	const { workflows } = draft;
	const hasWorkflows = workflows.length > 0;
	return hasWorkflows ? filingFunctions.mapWithWorkflows : filingFunctions.mapAlone;
}
