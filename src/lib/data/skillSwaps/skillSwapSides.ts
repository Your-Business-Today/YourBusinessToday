import { managesOrganisation, reachesOrganisation, type OrganisationVisitor } from '$lib/data/organisationAccess';
import type { SkillSwapAd, SkillSwapOffer } from './skillSwap';

/** Staff, or a manager of the organisation, swap skills for it. */
export function swapsForOrganisation(visitor: OrganisationVisitor, organisationId: string): boolean {
	if (visitor.isStaff) return true;
	return managesOrganisation(visitor.organisationMemberships, visitor.accountId, organisationId);
}

/** The offers a person may read on an ad: every one when they are on the posting business, otherwise only their own businesses' offers. */
export function offersSeenBy(visitor: OrganisationVisitor, ad: SkillSwapAd, offers: SkillSwapOffer[]): SkillSwapOffer[] {
	const isOnThePostingBusiness = reachesOrganisation(visitor, { id: ad.organisationId });
	if (isOnThePostingBusiness) return offers;
	return offers.filter((offer) => reachesOrganisation(visitor, { id: offer.organisationId }));
}

/** The offer the poster accepted, once the ad has swapped. */
export function acceptedOfferOf(ad: SkillSwapAd, offers: SkillSwapOffer[]): SkillSwapOffer | null {
	return offers.find((offer) => offer.id === ad.acceptedOfferId) ?? null;
}
