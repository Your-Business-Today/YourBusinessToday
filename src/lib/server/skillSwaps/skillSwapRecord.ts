import type { SkillSwapAd, SkillSwapOffer } from '$lib/data/skillSwaps/skillSwap';

export const skillSwapAdsTable = 'skill_swap_ads';
export const skillSwapOffersTable = 'skill_swap_offers';

const postingBusiness = 'business_profiles(trading_name)';
export const skillSwapAdColumns = `id, organisation_id, offering, area, posted_at, closed_at, accepted_offer_id, ${postingBusiness}`;
export const skillSwapOfferColumns = `id, ad_id, organisation_id, offering, offered_at, ${postingBusiness}`;

const unnamedBusiness = 'A business on Your Business Today';

type TradingNameRow = { trading_name: string } | null;

export type SkillSwapAdRow = {
	id: string;
	organisation_id: string;
	offering: string;
	area: string;
	posted_at: string;
	closed_at: string | null;
	accepted_offer_id: string | null;
	business_profiles: TradingNameRow;
};

export type SkillSwapOfferRow = {
	id: string;
	ad_id: string;
	organisation_id: string;
	offering: string;
	offered_at: string;
	business_profiles: TradingNameRow;
};

function tradingNameOf(business: TradingNameRow): string {
	return business?.trading_name ?? unnamedBusiness;
}

export function toSkillSwapAd(row: SkillSwapAdRow): SkillSwapAd {
	return {
		id: row.id,
		organisationId: row.organisation_id,
		tradingName: tradingNameOf(row.business_profiles),
		offering: row.offering,
		area: row.area,
		postedAt: row.posted_at,
		closedAt: row.closed_at,
		acceptedOfferId: row.accepted_offer_id
	};
}

export function toSkillSwapOffer(row: SkillSwapOfferRow): SkillSwapOffer {
	return {
		id: row.id,
		adId: row.ad_id,
		organisationId: row.organisation_id,
		tradingName: tradingNameOf(row.business_profiles),
		offering: row.offering,
		offeredAt: row.offered_at
	};
}
