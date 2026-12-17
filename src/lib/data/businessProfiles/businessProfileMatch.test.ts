import { describe, expect, it } from 'vitest';
import { recommendBusinesses } from './businessProfileMatch';
import type { BusinessProfile } from './businessProfile';

const london = { latitude: 51.5072, longitude: -0.1276 };
const croydon = { latitude: 51.3762, longitude: -0.0982 };
const noReviewsYet = new Map();
const manchester = { latitude: 53.4808, longitude: -2.2426 };

const profile = (tradingName: string, skills: string[], at: typeof london, extra: Partial<BusinessProfile> = {}): BusinessProfile => ({
	organisationId: tradingName,
	tradingName,
	description: '',
	skills,
	areaServed: '',
	travelsMiles: 30,
	contactEmail: '',
	contactPhone: '',
	website: '',
	isPublished: true,
	updatedAt: '2026-12-17T09:00:00Z',
	...at,
	...extra
});

describe('recommending a business for a skill in a place', () => {
	const nearBuilder = profile('Thames Building Co', ['extensions'], london);
	const furtherBuilder = profile('Croydon Works', ['Builder', 'roofing'], croydon);
	const northernBuilder = profile('Northern Builds', ['builders'], manchester);
	const unpublishedBuilder = profile('Quiet Builders', ['builder'], london, { isPublished: false });
	const painter = profile('Brush and Roller', ['painter'], london);
	const profiles = [furtherBuilder, northernBuilder, unpublishedBuilder, painter, nearBuilder];

	it('finds every published builder that travels that far, nearest first, whatever the word ending or case', () => {
		const found = recommendBusinesses(profiles, 'Builder', london, noReviewsYet).map(({ profile }) => profile.tradingName);
		expect(found).toEqual(['Thames Building Co', 'Croydon Works']);
	});

	it('finds nobody for a skill nobody offers', () => {
		expect(recommendBusinesses(profiles, 'plumber', london, noReviewsYet)).toEqual([]);
	});

	it('puts the better reviewed first where two work from the same place, and carries each one\'s reviews', () => {
		const otherBuilder = profile('Bankside Builders', ['builder'], london);
		const reviews = new Map([[otherBuilder.organisationId, { averageRating: 4.5, reviewCount: 2 }]]);
		const found = recommendBusinesses([nearBuilder, otherBuilder], 'builder', london, reviews);
		expect(found.map(({ profile }) => profile.tradingName)).toEqual(['Bankside Builders', 'Thames Building Co']);
		expect(found[1].reviews).toEqual({ averageRating: null, reviewCount: 0 });
	});
});
