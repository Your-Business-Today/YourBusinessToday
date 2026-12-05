import { describe, expect, it } from 'vitest';
import { askedDistrict, isAskedFor, isAwaitingCover, nextDistrictInOrder, type QueuedDistrict } from './coverQueue';

const unread = { coverStartedAt: null, coveredAt: null, coverAskedAt: null };
const sutton = { territoryId: 'sutton-id', territoryName: 'Sutton' };
const kingston = { territoryId: 'kingston-id', territoryName: 'Kingston' };

const districts: QueuedDistrict[] = [
	{ ...unread, ...sutton, outcode: 'SM1' },
	{ ...unread, ...kingston, outcode: 'KT10' },
	{ ...unread, ...kingston, outcode: 'KT2' },
	{ ...unread, ...kingston, outcode: 'KT1', coveredAt: '2026-12-04T03:00:00+00:00' }
];

describe('the order districts are covered in', () => {
	it('takes the territories in name order and each one\'s districts in district order, leaving out what is covered', () => {
		expect(nextDistrictInOrder(districts)?.outcode).toBe('KT2');
	});

	it('has nothing next once every district is covered', () => {
		const covered = districts.map((district) => ({ ...district, coveredAt: '2026-12-04T03:00:00+00:00' }));
		expect(nextDistrictInOrder(covered)).toBeNull();
		expect(askedDistrict(covered)).toBeNull();
	});

	it('puts a district asked for before the rest, the latest asked first', () => {
		const asked = districts.map((district) => ({ ...district }));
		asked[0].coverAskedAt = '2026-12-05T09:00:00+00:00';
		asked[1].coverAskedAt = '2026-12-05T10:00:00+00:00';
		expect(askedDistrict(asked)?.outcode).toBe('KT10');
	});

	it('reads a covered district again only when it was asked for after it was covered', () => {
		const covered = { ...unread, coveredAt: '2026-12-04T03:00:00.5+00:00' };
		expect(isAwaitingCover(covered)).toBe(false);
		expect(isAskedFor({ ...covered, coverAskedAt: '2026-12-03T03:00:00+00:00' })).toBe(false);
		expect(isAskedFor({ ...covered, coverAskedAt: '2026-12-04T03:00:00.75+00:00' })).toBe(true);
	});
});
