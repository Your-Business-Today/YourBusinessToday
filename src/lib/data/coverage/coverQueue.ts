import { compareDistricts } from '$lib/data/postcodeDistricts';
import type { DistrictCover } from './coverageStanding';

/** A district as the covering run reads it: whose it is, where its read stands and the place it holds in the reading order. */
export type QueuedDistrict = DistrictCover & { outcode: string; coverPosition: number | null; territoryId: string; territoryName: string };

const neverAsked = 0;
const afterEveryPlace = Number.POSITIVE_INFINITY;

function momentOf(timestamp: string | null): number {
	return timestamp === null ? neverAsked : Date.parse(timestamp);
}

/** A district waits to be read until it has been covered, and again once it is asked for after that. */
export function isAwaitingCover(cover: DistrictCover): boolean {
	if (cover.coveredAt === null) return true;
	return momentOf(cover.coverAskedAt) > momentOf(cover.coveredAt);
}

/** The districts still to read, in the order they are read: by the place each holds, those with none yet last, in district order. */
export function readingQueueOf(districts: QueuedDistrict[]): QueuedDistrict[] {
	return districts.filter(isAwaitingCover).sort(inReadingOrder);
}

function inReadingOrder(first: QueuedDistrict, second: QueuedDistrict): number {
	const firstPlace = first.coverPosition ?? afterEveryPlace;
	const secondPlace = second.coverPosition ?? afterEveryPlace;
	return firstPlace === secondPlace ? compareDistricts(first.outcode, second.outcode) : firstPlace - secondPlace;
}
