import type { SupabaseClient } from '@supabase/supabase-js';
import { draftsByFirm } from '$lib/data/approaches/draftsByFirm';
import { loadApproachesPage } from '$lib/server/approaches/loadApproachesPage';
import { placeKey, placeKinds } from '$lib/data/networkPlaces';
import { readPickedFirmDirectors } from './pickedFirmDirectors';
import { showRoute } from '$lib/data/routeDisplay';
import { warmestNamedRoute } from '$lib/server/network/warmestNamedRoute';
import type { PickedFirmDirector } from '$lib/data/pickedProspects/pickedFirmDirector';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

/** Everything a picked firm's page shows: the firm, its directors, the warmest way in to any of them and its drafts. */
export async function loadPickedFirm(supabase: SupabaseClient, prospect: PickedProspect) {
	const [{ directors, unreadReason }, { approaches }] = await Promise.all([
		readPickedFirmDirectors(supabase, prospect.companyNumber),
		loadApproachesPage(supabase)
	]);
	const route = await warmestNamedRoute(supabase, routeTargetsOf(prospect, directors));
	const drafts = draftsByFirm(approaches).get(prospect.companyNumber) ?? [];
	return { prospect, directors, unreadReason, route: route === null ? null : showRoute(route), drafts };
}

function routeTargetsOf(prospect: PickedProspect, directors: PickedFirmDirector[]): string[] {
	const people = directors.flatMap(({ held }) => (held === null ? [] : [placeKey(placeKinds.person, held.personId)]));
	const lead = prospect.clientId === null ? [] : [placeKey(placeKinds.lead, prospect.clientId)];
	return [...lead, ...people];
}
