import type { SkillSwapAd, SkillSwapOffer } from '$lib/data/skillSwaps/skillSwap';

const noOpenAds = 'No business has an open skill swap ad just now.';

/** One ad in a line: who will do what, where, and its id for an offer. */
export function describeSkillSwapAd(ad: SkillSwapAd): string {
	const standing = ad.closedAt === null ? 'open' : `swapped ${ad.closedAt}`;
	return `- ${ad.tradingName} (organisation ${ad.organisationId}): "${ad.offering}" in ${ad.area}, ${standing} (ad id: ${ad.id})`;
}

/** One offer in a line: who will do what in return, and its id for the poster to accept. */
export function describeSkillSwapOffer(offer: SkillSwapOffer): string {
	return `- ${offer.tradingName} (organisation ${offer.organisationId}): "${offer.offering}", ${offer.offeredAt} (offer id: ${offer.id})`;
}

export function describeOpenSkillSwapAds(ads: SkillSwapAd[]): string {
	if (ads.length === 0) return noOpenAds;
	return [`${ads.length} open skill swap ads, newest first:`, ...ads.map(describeSkillSwapAd)].join('\n');
}

/** An ad with the offers the caller may read, and who it swapped with once it has. */
export function describeSwapWithOffers(ad: SkillSwapAd, offers: SkillSwapOffer[], accepted: SkillSwapOffer | null): string {
	const swappedWith = accepted === null ? [] : [`Swapped with ${accepted.tradingName}: "${accepted.offering}"`];
	const offerLines = offers.length === 0 ? ['No offers you can see yet.'] : ['Offers:', ...offers.map(describeSkillSwapOffer)];
	return [describeSkillSwapAd(ad), ...swappedWith, ...offerLines].join('\n');
}
