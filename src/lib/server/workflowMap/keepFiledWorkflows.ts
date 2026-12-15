import { strayWorkflowStation } from '$lib/data/workflowMap/mapWorkflows';
import { readLatestWorkflowMap } from './readLatestWorkflowMap';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { WorkflowMapDraft } from '$lib/data/workflowMap/workflowMap';
import type { Refusal } from '$lib/server/portal/portalFormReading';

const restateWorkflows = 'This map leaves out the workflows the version before it named: give workflows with the map, as they should read now.';

/** A whole map filed without naming workflows keeps those of the version before it, refused where one would lose a station. */
export async function keepFiledWorkflows(supabase: SupabaseClient, organisationId: string, draft: WorkflowMapDraft): Promise<WorkflowMapDraft | Refusal> {
	const latest = await readLatestWorkflowMap(supabase, organisationId, draft.stage);
	if (latest === null) return draft;
	const stray = strayWorkflowStation(latest.workflows, draft.lines);
	if (stray !== null) return { refusal: `${stray} ${restateWorkflows}` };
	return { ...draft, workflows: latest.workflows };
}
