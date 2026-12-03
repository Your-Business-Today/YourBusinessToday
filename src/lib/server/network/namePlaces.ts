import type { SupabaseClient } from '@supabase/supabase-js';
import { placeKey, placeOfKey, placeKinds, type PlaceKind } from '$lib/data/networkPlaces';

const tableOfKind: Record<PlaceKind, string> = {
	[placeKinds.person]: 'people',
	[placeKinds.lead]: 'clients',
	[placeKinds.organisation]: 'network_organisations'
};

/** The name of each place on a route, read from the register it is on. */
export async function namePlaces(supabase: SupabaseClient, keys: string[]): Promise<Map<string, string>> {
	const names = new Map<string, string>();
	for (const kind of Object.values(placeKinds)) {
		const ids = keys.map(placeOfKey).filter((place) => place.kind === kind).map((place) => place.id);
		if (ids.length === 0) continue;
		const { data, error } = await supabase.from(tableOfKind[kind]).select('id, name').in('id', ids);
		if (error) throw error;
		for (const row of data as { id: string; name: string }[]) names.set(placeKey(kind, row.id), row.name);
	}
	return names;
}
