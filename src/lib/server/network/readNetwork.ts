import type { SupabaseClient } from '@supabase/supabase-js';
import { getConnectionsOfLead, getConnectionsOfPerson } from './getConnections';
import { placeKey, placeKinds } from '$lib/data/networkPlaces';
import { warmestNamedRoute } from './warmestNamedRoute';
import type { HeldConnection } from './connectionRecord';
import type { RouteStep } from '$lib/data/networkRoute';

/** Whose network to read: a person, or a lead with everyone who sits on it. */
export type NetworkSubject = { kind: 'person' | 'lead'; id: string };

/** A route with every place on it named. */
export type NamedRoute = { start: string; steps: RouteStep[]; names: Map<string, string> };

export type NetworkReading = { connections: HeldConnection[]; route: NamedRoute | null };

/** Who the subject is connected to, and the shortest route to them from one of our own people, with its places named. */
export async function readNetwork(supabase: SupabaseClient, subject: NetworkSubject): Promise<NetworkReading> {
	const isPerson = subject.kind === placeKinds.person;
	const target = placeKey(isPerson ? placeKinds.person : placeKinds.lead, subject.id);
	const [connections, route] = await Promise.all([
		isPerson ? getConnectionsOfPerson(supabase, subject.id) : getConnectionsOfLead(supabase, subject.id),
		warmestNamedRoute(supabase, [target])
	]);
	return { connections, route };
}
