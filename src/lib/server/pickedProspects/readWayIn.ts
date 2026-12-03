import type { SupabaseClient } from '@supabase/supabase-js';
import { placeKey, placeKinds } from '$lib/data/networkPlaces';
import { readPickedFirmDirectors } from './pickedFirmDirectors';
import { warmestNamedRoute } from '$lib/server/network/warmestNamedRoute';
import type { NamedRoute } from '$lib/server/network/readNetwork';
import type { PickedFirmDirector } from '$lib/data/pickedProspects/pickedFirmDirector';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

export type WayIn = { directors: PickedFirmDirector[]; unreadReason: string | null; route: NamedRoute | null };

/** The firm's directors from Companies House and the warmest way in to it or any of them, read from the network kept. */
export async function readWayIn(supabase: SupabaseClient, prospect: PickedProspect): Promise<WayIn> {
	const { directors, unreadReason } = await readPickedFirmDirectors(supabase, prospect.companyNumber);
	const route = await warmestNamedRoute(supabase, routeTargetsOf(prospect, directors));
	return { directors, unreadReason, route };
}

function routeTargetsOf(prospect: PickedProspect, directors: PickedFirmDirector[]): string[] {
	const people = directors.flatMap(({ held }) => (held === null ? [] : [placeKey(placeKinds.person, held.personId)]));
	const lead = prospect.clientId === null ? [] : [placeKey(placeKinds.lead, prospect.clientId)];
	return [...lead, ...people];
}
