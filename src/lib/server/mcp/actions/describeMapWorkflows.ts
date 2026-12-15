import { workflowStandingNames, workflowsOnMap, type WorkflowOnMap } from '$lib/data/workflowMap/mapWorkflows';
import type { WorkflowMapVersion } from '$lib/data/workflowMap/workflowMap';

const noWorkflowsNamed = '### Workflows\n\nNone named yet.';

/** The workflows a map names, each with what starts it, its outcome, its stations in order and where it stands. */
export function workflowSection(map: WorkflowMapVersion): string {
	const workflows = workflowsOnMap(map);
	if (workflows.length === 0) return noWorkflowsNamed;
	return ['### Workflows', ...workflows.map(describeWorkflow)].join('\n');
}

function describeWorkflow({ workflow, stations, liveCount, standing }: WorkflowOnMap): string {
	const stands = `${workflowStandingNames[standing]}, ${liveCount} of ${stations.length} stations in our products`;
	const passes = workflow.stationKeys.map((stationKey) => `\`${stationKey}\``).join(', ');
	return `- **${workflow.name}** \`${workflow.key}\` (${stands}). Started by: ${workflow.startedBy} Outcome: ${workflow.outcome} Stations in order: ${passes}.`;
}
