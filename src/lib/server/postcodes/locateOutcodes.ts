import type { Coordinates } from '$lib/data/distance';
import { postcodesApiOrigin, requestPostcodes } from './postcodesRequest';

const outcodesPath = '/outcodes/';

/** Where each postcode district is on the ground, or null for one the Royal Mail does not have. */
export async function locateOutcodes(outcodes: string[]): Promise<Map<string, Coordinates | null>> {
	const entries = await Promise.all(outcodes.map(async (outcode) => [outcode, await locateOutcode(outcode)] as const));
	return new Map(entries);
}

async function locateOutcode(outcode: string): Promise<Coordinates | null> {
	const body = await requestPostcodes(new URL(`${outcodesPath}${encodeURIComponent(outcode)}`, postcodesApiOrigin));
	if (typeof body.result !== 'object' || body.result === null) return null;
	const result = body.result as Record<string, unknown>;
	const latitude = Number(result.latitude);
	const longitude = Number(result.longitude);
	const isPlaced = result.latitude !== null && result.longitude !== null && !Number.isNaN(latitude) && !Number.isNaN(longitude);
	return isPlaced ? { latitude, longitude } : null;
}
