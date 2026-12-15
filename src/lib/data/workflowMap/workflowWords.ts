import { workflowStandingNames, type WorkflowOnMap } from './mapWorkflows';

/** The words of the Workflows table, on every page that draws a business's map. */
export const workflowWords = {
	label: 'Workflows',
	workflow: 'Workflow',
	startedBy: 'Started by',
	outcome: 'Outcome',
	stations: 'Stations in order',
	standsToday: 'Stands today',
	deliveredByProduct: 'Workflows this product delivers',
	noneThroughProduct: 'No named workflow passes a station of this product yet.',
	noneNamed: 'No workflows are named on this map yet. Ask your Claude to "map the workflows" and it will name them with the map.'
} as const;

/** Where a workflow stands today, with how many of its stations are done in our products. */
export function standingSentence({ standing, liveCount, stations }: WorkflowOnMap): string {
	return `${workflowStandingNames[standing]}: ${liveCount} of ${stations.length} stations live`;
}
