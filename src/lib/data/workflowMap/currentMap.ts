import { mapStageNames } from './workflowMapWords';
import { stationState, type MapHandover, type MapStage, type MapStation, type WorkflowMapVersion } from './workflowMap';
import type { OrganisationWorkflowMaps } from './organisationWorkflowMaps';

/** Current is the business today. It is worked out from the two filed maps on every read and is never filed. */
export const currentView = 'current';

/** The three maps of one business, in the order they are shown. */
export const mapViews = ['before', currentView, 'after'] as const;
export type MapView = MapStage | typeof currentView;

export const mapViewNames: Record<MapView, string> = { ...mapStageNames, current: 'Current' };

/** The business today: the AI-first map, with each station still only planned shown as the Before has it done. */
export function currentMapOf({ before, after }: OrganisationWorkflowMaps): WorkflowMapVersion | null {
	if (after === null) return null;
	if (before === null) return after;
	const lines = after.lines.map((line) => ({ ...line, stations: line.stations.map((station) => stationToday(before, station)) }));
	const handovers = after.handovers.map((handover) => handoverToday(before, after, handover));
	return { ...after, lines, handovers };
}

/** The map a view shows, or null while it cannot be shown yet. */
export function mapOfView(maps: OrganisationWorkflowMaps, view: MapView): WorkflowMapVersion | null {
	if (view === currentView) return currentMapOf(maps);
	return maps[view];
}

function stationToday(before: WorkflowMapVersion, station: MapStation): MapStation {
	if (station.state !== stationState.planned) return station;
	return stationOn(before, station.key) ?? station;
}

function handoverToday(before: WorkflowMapVersion, after: WorkflowMapVersion, handover: MapHandover): MapHandover {
	const isStillAsBefore = isPlannedOn(after, handover.fromKey) || isPlannedOn(after, handover.toKey);
	if (!isStillAsBefore) return handover;
	const earlier = before.handovers.find(({ fromKey, toKey }) => fromKey === handover.fromKey && toKey === handover.toKey);
	return earlier ?? handover;
}

function isPlannedOn(map: WorkflowMapVersion, stationKey: string): boolean {
	const station = stationOn(map, stationKey);
	return station?.state === stationState.planned;
}

function stationOn(map: WorkflowMapVersion, stationKey: string): MapStation | null {
	const stations = map.lines.flatMap((line) => line.stations);
	return stations.find((station) => station.key === stationKey) ?? null;
}
