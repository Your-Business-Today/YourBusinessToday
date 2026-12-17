import { madeUpBusinessProfile, madeUpOtherBusinessId, madeUpOtherTradingName, madeUpReviewedBusiness, madeUpTradingName } from './madeUpBusinessProfile';
import { madeUpOrganisationId } from './madeUpStaffMember';
import type { MadeUpData } from '../standIn/madeUpData';

export const madeUpRoofAdId = '64646464-6464-4464-8464-000000000001';
export const madeUpOwnAdId = '64646464-6464-4464-8464-000000000002';
export const madeUpSwappedAdId = '64646464-6464-4464-8464-000000000003';
export const madeUpRoofOffering = 'I will paint your roof';
export const madeUpGutterOffering = 'I will clean your gutters';
export const madeUpWallOffering = 'I will rebuild your garden wall';

const gutterOfferId = '65656565-6565-4565-8565-000000000001';
const posterAccountId = '63636363-6363-4363-8363-000000000009';

const ad = (id: string, organisationId: string, tradingName: string, offering: string, acceptedOfferId: string | null) => ({
	id,
	organisation_id: organisationId,
	offering,
	area: 'Bristol',
	posted_by: posterAccountId,
	posted_at: '2026-12-16T09:00:00Z',
	closed_at: acceptedOfferId === null ? null : '2026-12-17T09:00:00Z',
	accepted_offer_id: acceptedOfferId,
	business_profiles: { trading_name: tradingName }
});

const gutterOffer = (adId: string) => ({
	id: gutterOfferId,
	ad_id: adId,
	organisation_id: madeUpOtherBusinessId,
	offering: madeUpGutterOffering,
	offered_by: posterAccountId,
	offered_at: '2026-12-16T15:00:00Z',
	business_profiles: { trading_name: madeUpOtherTradingName }
});

const bothBusinesses = { business_profiles: [...madeUpBusinessProfile.business_profiles, ...madeUpReviewedBusiness.business_profiles] };

/** The board with the roofer's open ad, which the made-up organisation, a builder, can offer on. */
export const madeUpOpenBoard: MadeUpData['tables'] = {
	...bothBusinesses,
	skill_swap_ads: [ad(madeUpRoofAdId, madeUpOtherBusinessId, madeUpOtherTradingName, madeUpRoofOffering, null)],
	skill_swap_offers: []
};

/** The made-up organisation's own open ad, with the roofer's offer waiting to be accepted. */
export const madeUpOwnAdWithAnOffer: MadeUpData['tables'] = {
	...bothBusinesses,
	skill_swap_ads: [ad(madeUpOwnAdId, madeUpOrganisationId, madeUpTradingName, madeUpWallOffering, null)],
	skill_swap_offers: [gutterOffer(madeUpOwnAdId)]
};

/** The same ad once the roofer's offer was accepted. */
export const madeUpSwappedAd: MadeUpData['tables'] = {
	...bothBusinesses,
	skill_swap_ads: [ad(madeUpSwappedAdId, madeUpOrganisationId, madeUpTradingName, madeUpWallOffering, gutterOfferId)],
	skill_swap_offers: [gutterOffer(madeUpSwappedAdId)]
};
