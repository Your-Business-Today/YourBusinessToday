import { placeOfKey, placeKinds } from './networkPlaces';
import type { RouteStep } from './networkRoute';

/** A place on a route as the page shows it: its name and the page it opens, when it has one. */
export type RoutePlace = { name: string; page: string | null };

/** One step along a route as a reader says it: how the link holds, the place it reaches, and whether a screenshot shows it. */
export type RouteStepShown = { phrase: string; reached: RoutePlace; isFromRegister: boolean };

/** A route ready to show: the one of our own people it starts from, each step after, and whether the subject is one of ours. */
export type RouteShown = { start: RoutePlace; steps: RouteStepShown[]; isOneOfOurs: boolean };

const unnamed = 'someone unnamed';

/** Lays a named route out for the page, each place with its name and the page it opens. */
export function showRoute(route: { start: string; steps: RouteStep[]; names: Map<string, string> }): RouteShown {
	const placeOf = (key: string): RoutePlace => ({ name: route.names.get(key) ?? unnamed, page: pageOfPlace(key) });
	const steps = route.steps.map(({ link, reached }) => ({ phrase: link.phrase, reached: placeOf(reached), isFromRegister: link.captureId === null }));
	return { start: placeOf(route.start), steps, isOneOfOurs: steps.length === 0 };
}

function pageOfPlace(key: string): string | null {
	const place = placeOfKey(key);
	if (place.kind === placeKinds.person) return `/people/${place.id}`;
	if (place.kind === placeKinds.lead) return `/clients/${place.id}`;
	return null;
}
