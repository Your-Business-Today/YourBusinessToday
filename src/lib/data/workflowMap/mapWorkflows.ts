import { currentMapOf } from './currentMap';
import { stationState, type MapLine, type MapStation, type MapWorkflow, type WorkflowMapVersion } from './workflowMap';
import type { OrganisationWorkflowMaps } from './organisationWorkflowMaps';

/** Where a workflow stands on a map: none of its stations in our products yet, some of them, or every one. */
export const workflowStandings = ['not_started', 'part_live', 'live'] as const;
export type WorkflowStanding = (typeof workflowStandings)[number];

export const workflowStanding = {
	notStarted: 'not_started',
	partLive: 'part_live',
	live: 'live'
} as const satisfies Record<string, WorkflowStanding>;

export const workflowStandingNames: Record<WorkflowStanding, string> = {
	not_started: 'Not started',
	part_live: 'Part live',
	live: 'Live'
};

/** A workflow as a map holds it: its stations in order, how many are done in our products, and so where it stands. */
export type WorkflowOnMap = { workflow: MapWorkflow; stations: MapStation[]; liveCount: number; standing: WorkflowStanding };

/** The first station a workflow names that the lines do not hold, in a sentence, or null when every one is held. */
export function strayWorkflowStation(workflows: MapWorkflow[], lines: MapLine[]): string | null {
	const heldKeys = new Set(stationsOf(lines).map((station) => station.key));
	for (const workflow of workflows) {
		const strayKey = workflow.stationKeys.find((stationKey) => !heldKeys.has(stationKey));
		if (strayKey !== undefined) return `Workflow "${workflow.key}" names station "${strayKey}", which the map does not hold.`;
	}
	return null;
}

/** Every workflow of a map with where it stands on that map. */
export function workflowsOnMap(map: WorkflowMapVersion): WorkflowOnMap[] {
	const stationOfKey = new Map(stationsOf(map.lines).map((station) => [station.key, station]));
	return map.workflows.map((workflow) => {
		const stations = workflow.stationKeys.flatMap((stationKey) => stationOfKey.get(stationKey) ?? []);
		const liveCount = stations.filter((station) => station.state === stationState.ours).length;
		return { workflow, stations, liveCount, standing: standingOf(liveCount, stations.length) };
	});
}

/** The workflows of the business today: those of the Current map, or of the Before while no AI-first map is filed. */
export function workflowsToday(maps: OrganisationWorkflowMaps): WorkflowOnMap[] {
	const today = currentMapOf(maps) ?? maps.before;
	if (today === null) return [];
	return workflowsOnMap(today);
}

/** The workflows a product delivers: those of today that pass a station the AI-first map puts in that product. */
export function workflowsOfProduct(maps: OrganisationWorkflowMaps, productId: string): WorkflowOnMap[] {
	const { after } = maps;
	if (after === null) return [];
	const stationsInProduct = stationsOf(after.lines).filter((station) => station.productId === productId);
	const keysInProduct = new Set(stationsInProduct.map((station) => station.key));
	return workflowsToday(maps).filter(({ workflow }) => workflow.stationKeys.some((stationKey) => keysInProduct.has(stationKey)));
}

function standingOf(liveCount: number, stationCount: number): WorkflowStanding {
	if (liveCount === 0) return workflowStanding.notStarted;
	if (liveCount < stationCount) return workflowStanding.partLive;
	return workflowStanding.live;
}

function stationsOf(lines: MapLine[]): MapStation[] {
	return lines.flatMap((line) => line.stations);
}
