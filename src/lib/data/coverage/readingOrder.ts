import { formatBritishDate } from '$lib/data/britishDate';
import type { CoverageCounts } from './coverageCounts';
import type { QueuedDistrict } from './coverQueue';

/** One district of the reading order: the place it holds, what is left of it to read and roughly when its read will be done. */
export type ReadingOrderRow = { outcode: string; territoryName: string; place: number; outOf: number; companiesLeft: number; roughFinish: string };

export const firstPlace = 1;

export const readingNowNote = 'Reading now';

const noPaceYet = 'No pace yet';
const millisecondsPerDay = 24 * 60 * 60 * 1000;

/**
 * The reading order as the page lists it. A district is done once it and every district before it are read, so its
 * rough finish is all of that divided by the companies the run has been reading a day.
 */
export function readingOrderOf(queue: QueuedDistrict[], companiesLeftIn: Map<string, number>, companiesPerDay: number, now: Date): ReadingOrderRow[] {
	const leftOf = (district: QueuedDistrict) => companiesLeftIn.get(district.outcode) ?? 0;
	return queue.map((district, index) => {
		const leftThroughThis = queue.slice(0, index + 1).reduce((left, each) => left + leftOf(each), 0);
		const roughFinish = describeRoughFinish(leftThroughThis, companiesPerDay, now);
		return { outcode: district.outcode, territoryName: district.territoryName, place: index + firstPlace, outOf: queue.length, companiesLeft: leftOf(district), roughFinish };
	});
}

function describeRoughFinish(companiesLeft: number, companiesPerDay: number, now: Date): string {
	if (companiesPerDay <= 0) return noPaceYet;
	const daysAway = Math.ceil(companiesLeft / companiesPerDay);
	const finish = new Date(now.getTime() + daysAway * millisecondsPerDay);
	return `About ${formatBritishDate(finish.toISOString())}`;
}

/** The companies of each district whose accounts have not been read yet, added up from the counts of its sectors. */
export function companiesLeftByDistrict(counts: (CoverageCounts & { outcode: string })[]): Map<string, number> {
	const leftIn = new Map<string, number>();
	for (const count of counts) leftIn.set(count.outcode, (leftIn.get(count.outcode) ?? 0) + count.companyCount - count.accountsReadCount);
	return leftIn;
}

/** The place each district of the queue holds, by district. */
export function placesIn(queue: QueuedDistrict[]): Map<string, number> {
	return new Map(queue.map((district, index) => [district.outcode, index + firstPlace]));
}

/** Where a district still to read stands, said on its row of the coverage table. */
export function describePlace(place: number): string {
	return place === firstPlace ? readingNowNote : `Place ${place} to read`;
}

/** The order with one district moved to the place asked for, the rest keeping their order around it. */
export function movedToPlace(outcodes: string[], outcode: string, place: number): string[] {
	const others = outcodes.filter((each) => each !== outcode);
	const before = others.slice(0, place - firstPlace);
	const after = others.slice(place - firstPlace);
	return [...before, outcode, ...after];
}

/** The order with some districts brought to the top, in the order they already held among themselves. */
export function movedToTop(outcodes: string[], moving: string[]): string[] {
	const isMoving = (outcode: string) => moving.includes(outcode);
	return [...outcodes.filter(isMoving), ...outcodes.filter((outcode) => !isMoving(outcode))];
}

const wholeNumber = /^\d+$/;

/** The place as sent, or the refusal naming what a place may be; nothing is rounded or brought into range. */
export function readPlace(placeText: string, outOf: number): number | string {
	const refusal = `The place must be a whole number from ${firstPlace} to ${outOf}.`;
	if (!wholeNumber.test(placeText)) return refusal;
	const place = Number(placeText);
	const isInTheOrder = place >= firstPlace && place <= outOf;
	return isInTheOrder ? place : refusal;
}
