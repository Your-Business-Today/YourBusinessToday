import { madeUpOrganisationId } from './madeUpStaffMember';
import type { MadeUpData } from '../standIn/madeUpData';

export const madeUpTradingName = 'Harbour Lane Builders';
export const madeUpOtherBusinessId = '61616161-6161-4161-8161-000000000001';
export const madeUpOtherTradingName = 'Clifton Roofing';
export const madeUpReviewWords = 'Re-roofed our office in a week and left the yard spotless.';

/** The made-up organisation's published business profile: a builder in Bristol who travels 25 miles. */
export const madeUpBusinessProfile: MadeUpData['tables'] = {
	business_profiles: [
		{
			organisation_id: madeUpOrganisationId,
			trading_name: madeUpTradingName,
			description: 'Extensions, loft conversions and garden walls across Bristol and Bath.',
			skills: ['builder', 'loft conversions', 'bricklaying'],
			area_served: 'Bristol',
			latitude: 51.4545,
			longitude: -2.5879,
			travels_miles: 25,
			contact_email: 'hello@harbourlane.example',
			contact_phone: '0117 496 0000',
			website: 'https://harbourlane.example',
			is_published: true,
			updated_at: '2026-12-17T09:00:00Z'
		}
	]
};

const review = (number: number, organisationId: string, reviewerName: string, rating: number, words: string) => ({
	id: `62626262-6262-4262-8262-${String(number).padStart(12, '0')}`,
	organisation_id: organisationId,
	reviewer_account_id: `63636363-6363-4363-8363-${String(number).padStart(12, '0')}`,
	reviewer_name: reviewerName,
	rating,
	words,
	written_at: '2026-12-15T10:00:00Z'
});

/** Another organisation's published profile, a roofer in Bristol, with two reviews from people outside it. */
export const madeUpReviewedBusiness: MadeUpData['tables'] = {
	business_profiles: [
		{
			...madeUpBusinessProfile.business_profiles[0],
			organisation_id: madeUpOtherBusinessId,
			trading_name: madeUpOtherTradingName,
			skills: ['roofer', 'gutters'],
			description: 'Slate and tile roofs, gutters and fascias.'
		}
	],
	business_profile_reviews: [
		review(1, madeUpOtherBusinessId, 'Priya Shah', 5, madeUpReviewWords),
		review(2, madeUpOtherBusinessId, 'Tom Reid', 4, 'Good price, started a day late.')
	]
};

/** The made-up organisation's own profile with one review left on it. */
export const madeUpReviewedOwnProfile: MadeUpData['tables'] = {
	...madeUpBusinessProfile,
	business_profile_reviews: [review(3, madeUpOrganisationId, 'Priya Shah', 5, 'Our loft conversion came in on budget.')]
};
