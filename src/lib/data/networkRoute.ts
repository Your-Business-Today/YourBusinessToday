import { longestRoute } from './networkRules';

/** A link between two places on the network graph, as a reader says it, and the screenshot that shows it. */
export type NetworkLink = { from: string; to: string; phrase: string; captureId: string | null };

/** One step of a route: the link taken and the place it reaches. */
export type RouteStep = { link: NetworkLink; reached: string };


/** The shortest route from any of our own people to any of the targets, or null when none is within reach. */
export function warmestRoute(links: NetworkLink[], ours: string[], targets: string[]): { start: string; steps: RouteStep[] } | null {
	const wanted = new Set(targets);
	const startHere = ours.find((start) => wanted.has(start));
	if (startHere !== undefined) return { start: startHere, steps: [] };
	const reachedBy = searchOutwards(linksByPlace(links), ours, wanted);
	const end = targets.find((target) => reachedBy.has(target));
	if (end === undefined) return null;
	return traceBack(reachedBy, end);
}

function linksByPlace(links: NetworkLink[]): Map<string, NetworkLink[]> {
	const byPlace = new Map<string, NetworkLink[]>();
	for (const link of links) {
		byPlace.set(link.from, [...(byPlace.get(link.from) ?? []), link]);
		byPlace.set(link.to, [...(byPlace.get(link.to) ?? []), { ...link, from: link.to, to: link.from }]);
	}
	return byPlace;
}

/** Breadth first, so the first time a place is reached is by its shortest route. */
function searchOutwards(byPlace: Map<string, NetworkLink[]>, ours: string[], wanted: Set<string>): Map<string, NetworkLink | null> {
	const reachedBy = new Map<string, NetworkLink | null>(ours.map((start) => [start, null]));
	let frontier = [...ours];
	for (let depth = 0; depth < longestRoute && frontier.length > 0; depth += 1) {
		const next: string[] = [];
		for (const link of frontier.flatMap((place) => byPlace.get(place) ?? [])) {
			if (reachedBy.has(link.to)) continue;
			reachedBy.set(link.to, link);
			next.push(link.to);
		}
		const hasReachedATarget = next.some((place) => wanted.has(place));
		if (hasReachedATarget) return reachedBy;
		frontier = next;
	}
	return reachedBy;
}

function traceBack(reachedBy: Map<string, NetworkLink | null>, end: string): { start: string; steps: RouteStep[] } {
	const steps: RouteStep[] = [];
	let place = end;
	let link = reachedBy.get(place) ?? null;
	while (link !== null) {
		steps.unshift({ link, reached: place });
		place = link.from;
		link = reachedBy.get(place) ?? null;
	}
	return { start: place, steps };
}
