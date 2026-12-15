import type { SupabaseClient } from '@supabase/supabase-js';
import type { WorkflowMapDraft } from '$lib/data/workflowMap/workflowMap';

export type MapFiling = { organisationId: string; recordedBy: string; draft: WorkflowMapDraft };

const filingFunctions = { mapAlone: 'file_workflow_map', mapWithWorkflows: 'file_workflow_map_with_workflows' } as const;

/**
 * Files the next numbered version of an organisation's Before or After map, whole, and says which number it took.
 * A version that names workflows is filed by the function migration 0461 adds, in the same transaction as its map.
 */
export async function fileWorkflowMap(supabase: SupabaseClient, filing: MapFiling): Promise<number> {
	const { workflows } = filing.draft;
	const hasWorkflows = workflows.length > 0;
	const filingFunction = hasWorkflows ? filingFunctions.mapWithWorkflows : filingFunctions.mapAlone;
	const { data, error } = await supabase.rpc(filingFunction, {
		target_organisation: filing.organisationId,
		recorder: filing.recordedBy,
		map: filing.draft
	});
	if (error) throw error;
	return Number(data);
}
