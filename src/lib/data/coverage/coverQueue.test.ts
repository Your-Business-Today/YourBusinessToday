import { describe, expect, it } from 'vitest';
import { isAwaitingCover, readingQueueOf, type QueuedDistrict } from './coverQueue';

const unread = { coverStartedAt: null, coveredAt: null, coverAskedAt: null, coverPosition: null };
const sutton = { territoryId: 'sutton-id', territoryName: 'Sutton' };
const kingston = { territoryId: 'kingston-id', territoryName: 'Kingston' };

const districts: QueuedDistrict[] = [
	{ ...unread, ...sutton, outcode: 'SM1', coverPosition: 1 },
	{ ...unread, ...kingston, outcode: 'KT10' },
	{ ...unread, ...kingston, outcode: 'KT2', coverPosition: 3 },
	{ ...unread, ...kingston, outcode: 'KT3' },
	{ ...unread, ...kingston, outcode: 'KT1', coverPosition: 2, coveredAt: '2026-12-04T03:00:00+00:00' }
];

describe('the order districts are read in', () => {
	it('takes the districts by the place each holds, leaving out what is covered, with those given no place last in district order', () => {
		expect(readingQueueOf(districts).map((district) => district.outcode)).toEqual(['SM1', 'KT2', 'KT3', 'KT10']);
	});

	it('has nothing to read once every district is covered', () => {
		const covered = districts.map((district) => ({ ...district, coveredAt: '2026-12-04T03:00:00+00:00' }));
		expect(readingQueueOf(covered)).toEqual([]);
	});

	it('reads a covered district again only when it was asked for after it was covered', () => {
		const covered = { ...unread, coveredAt: '2026-12-04T03:00:00.5+00:00' };
		expect(isAwaitingCover(covered)).toBe(false);
		expect(isAwaitingCover({ ...covered, coverAskedAt: '2026-12-03T03:00:00+00:00' })).toBe(false);
		expect(isAwaitingCover({ ...covered, coverAskedAt: '2026-12-04T03:00:00.75+00:00' })).toBe(true);
	});
});
