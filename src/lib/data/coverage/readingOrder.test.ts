import { describe, expect, it } from 'vitest';
import { companiesLeftByDistrict, describePlace, movedToPlace, movedToTop, placesIn, readingOrderOf, readPlace } from './readingOrder';
import type { QueuedDistrict } from './coverQueue';

const unread = { coverStartedAt: null, coveredAt: null, coverAskedAt: null, coverPosition: null, territoryId: 'kingston-id', territoryName: 'Kingston' };
const queue: QueuedDistrict[] = [
	{ ...unread, outcode: 'KT1' },
	{ ...unread, outcode: 'KT2' },
	{ ...unread, outcode: 'KT3' }
];
const companiesLeftIn = new Map([
	['KT1', 1000],
	['KT2', 2500],
	['KT3', 500]
]);
const now = new Date('2026-12-05T18:00:00Z');
const outcodes = queue.map((district) => district.outcode);

describe('the reading order', () => {
	it('numbers the districts and gives each a rough finish once it and all before it are read', () => {
		const rows = readingOrderOf(queue, companiesLeftIn, 1000, now);
		expect(rows.map(({ outcode, place, companiesLeft, roughFinish }) => [outcode, place, companiesLeft, roughFinish])).toEqual([
			['KT1', 1, 1000, 'About 6 Dec 2026'],
			['KT2', 2, 2500, 'About 9 Dec 2026'],
			['KT3', 3, 500, 'About 9 Dec 2026']
		]);
		expect(rows[0].outOf).toBe(3);
	});

	it('counts what is left of a district across its sectors', () => {
		const counts = [
			{ outcode: 'KT1', companyCount: 30, accountsReadCount: 12, pickedCount: 2 },
			{ outcode: 'KT1', companyCount: 10, accountsReadCount: 8, pickedCount: 0 }
		];
		expect(companiesLeftByDistrict(counts).get('KT1')).toBe(20);
	});

	it('gives no date while the run has read nothing lately', () => {
		expect(readingOrderOf(queue, companiesLeftIn, 0, now)[0].roughFinish).toBe('No pace yet');
	});

	it('says the first district is being read now and the rest hold a place', () => {
		expect(describePlace(placesIn(queue).get('KT1') ?? 0)).toBe('Reading now');
		expect(describePlace(placesIn(queue).get('KT3') ?? 0)).toBe('Place 3 to read');
	});

	it('moves one district to a place and keeps the rest in their order', () => {
		expect(movedToPlace(outcodes, 'KT3', 1)).toEqual(['KT3', 'KT1', 'KT2']);
		expect(movedToPlace(outcodes, 'KT1', 2)).toEqual(['KT2', 'KT1', 'KT3']);
		expect(movedToPlace(outcodes, 'KT1', 3)).toEqual(['KT2', 'KT3', 'KT1']);
	});

	it('brings several districts to the top in the order they held', () => {
		expect(movedToTop(outcodes, ['KT3', 'KT2'])).toEqual(['KT2', 'KT3', 'KT1']);
	});

	it('refuses a place that is not a whole number within the order', () => {
		expect(readPlace('2', 3)).toBe(2);
		expect(readPlace('0', 3)).toBe('The place must be a whole number from 1 to 3.');
		expect(readPlace('4', 3)).toBe('The place must be a whole number from 1 to 3.');
		expect(readPlace('1.5', 3)).toBe('The place must be a whole number from 1 to 3.');
	});
});
