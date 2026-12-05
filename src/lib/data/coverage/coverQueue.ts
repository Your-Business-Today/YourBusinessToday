import { compareDistricts } from '$lib/data/postcodeDistricts';
import type { DistrictCover } from './coverageStanding';

/** A district as the covering run reads it: whose it is, where its read stands and when it was last asked for. */
export type QueuedDistrict = DistrictCover & { outcode: string; territoryId: string; territoryName: string };

const neverAsked = 0;

function momentOf(timestamp: string | null): number {
	return timestamp === null ? neverAsked : Date.parse(timestamp);
}

/** A district waits to be read until it has been covered, and again once it is asked for after that. */
export function isAwaitingCover(cover: DistrictCover): boolean {
	if (cover.coveredAt === null) return true;
	return momentOf(cover.coverAskedAt) > momentOf(cover.coveredAt);
}

/** Asked for by someone and not read since: these go before the districts taken in order. */
export function isAskedFor(cover: DistrictCover): boolean {
	return cover.coverAskedAt !== null && isAwaitingCover(cover);
}

/** The district asked for most recently that still waits, or null when nobody is waiting on one. */
export function askedDistrict(districts: QueuedDistrict[]): QueuedDistrict | null {
	const asked = districts.filter(isAskedFor).sort(latestAskedFirst);
	return asked[0] ?? null;
}

function latestAskedFirst(first: QueuedDistrict, second: QueuedDistrict): number {
	const askedApart = momentOf(second.coverAskedAt) - momentOf(first.coverAskedAt);
	return askedApart === 0 ? compareDistricts(first.outcode, second.outcode) : askedApart;
}

/** The next district nobody asked for: territory by territory in name order, each territory's districts in district order. */
export function nextDistrictInOrder(districts: QueuedDistrict[]): QueuedDistrict | null {
	const waiting = districts.filter(isAwaitingCover).sort(inTerritoryOrder);
	return waiting[0] ?? null;
}

function inTerritoryOrder(first: QueuedDistrict, second: QueuedDistrict): number {
	const territoriesApart = first.territoryName.localeCompare(second.territoryName);
	return territoriesApart === 0 ? compareDistricts(first.outcode, second.outcode) : territoriesApart;
}
