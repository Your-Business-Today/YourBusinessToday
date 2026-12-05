import type { Coordinates } from '$lib/data/distance';
import { lookupPostcode } from './lookupPostcode';
import { postcodeIn } from '$lib/data/postcode';
import { postcodesApiOrigin, requestPostcodes } from './postcodesRequest';

/** A place on the ground as someone typed it, a postcode or a town, with the name it was found under. */
export type NamedPlace = Coordinates & { name: string };

const placesPath = '/places';
const bestMatchOnly = 1;

/** The postcode or the town typed, placed on the ground, or null when neither is known. */
export async function lookupPlace(typed: string): Promise<NamedPlace | null> {
	const isPostcode = postcodeIn(typed) !== '';
	return isPostcode ? lookupPostcodePlace(typed) : lookupTown(typed.trim());
}

async function lookupPostcodePlace(typed: string): Promise<NamedPlace | null> {
	const location = await lookupPostcode(typed);
	if (location === null) return null;
	return { name: location.postcode, latitude: location.latitude, longitude: location.longitude };
}

async function lookupTown(town: string): Promise<NamedPlace | null> {
	if (town === '') return null;
	const url = new URL(placesPath, postcodesApiOrigin);
	url.searchParams.set('q', town);
	url.searchParams.set('limit', String(bestMatchOnly));
	const body = await requestPostcodes(url);
	const [best] = Array.isArray(body.result) ? (body.result as Record<string, unknown>[]) : [];
	if (best === undefined) return null;
	const latitude = Number(best.latitude);
	const longitude = Number(best.longitude);
	if (Number.isNaN(latitude) || Number.isNaN(longitude)) return null;
	return { name: String(best.name_1 ?? town), latitude, longitude };
}
