import type { SupabaseClient } from '@supabase/supabase-js';
import { compareDistricts } from '$lib/data/postcodeDistricts';
import { findOutcodesWithin } from '$lib/server/postcodes/findOutcodesWithin';
import { lookupPlace } from '$lib/server/postcodes/lookupPlace';
import { milesToMetres, type RadiusMiles } from '$lib/data/mapRadii';
import { readDistrictHolders } from './districtHolders';

/** A district near the place asked about, and the territory that already holds it, or null when it is free to take. */
export type SuggestedDistrict = { outcode: string; heldBy: string | null };

/** The districts within reach of a town or postcode, for someone naming a new territory to tick. */
export type DistrictSuggestion = { around: string; radiusMiles: RadiusMiles; districts: SuggestedDistrict[] };

export type DistrictSearch = { place: string; radiusMiles: RadiusMiles };

/** The districts within the radius of the place typed, each with who holds it; null when the place is not known. */
export async function suggestDistricts(supabase: SupabaseClient, search: DistrictSearch): Promise<DistrictSuggestion | null> {
	const place = await lookupPlace(search.place);
	if (place === null) return null;
	const outcodes = [...new Set(await findOutcodesWithin(place, milesToMetres(search.radiusMiles)))].sort(compareDistricts);
	const holders = await readDistrictHolders(supabase, outcodes);
	const holderOf = new Map(holders.map((holder) => [holder.outcode, holder.territoryName]));
	const districts = outcodes.map((outcode) => ({ outcode, heldBy: holderOf.get(outcode) ?? null }));
	return { around: place.name, radiusMiles: search.radiusMiles, districts };
}

export function freeDistrictsOf(suggestion: DistrictSuggestion): string[] {
	return suggestion.districts.filter((district) => district.heldBy === null).map((district) => district.outcode);
}
