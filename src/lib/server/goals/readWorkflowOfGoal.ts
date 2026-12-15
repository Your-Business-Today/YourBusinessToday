import { readVersionWorkflows } from '$lib/server/workflowMap/readVersionWorkflows';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Goal } from './goalRecord';
import type { MapWorkflow } from '$lib/data/workflowMap/workflowMap';

/**
 * The workflow a service goal delivers, on the confirmed map version it was raised from; none for any other goal.
 * The map's tables are the server's alone, so this reads with the service key: only call it once the caller has
 * been let in to the goal's project.
 */
export async function readWorkflowOfGoal(goal: Goal): Promise<MapWorkflow | null> {
	const { workflowMapVersionId, workflowKey } = goal;
	if (workflowMapVersionId === null || workflowKey === null) return null;
	const workflows = await readVersionWorkflows(supabaseServiceClient(), workflowMapVersionId);
	return workflows.find((workflow) => workflow.key === workflowKey) ?? null;
}
