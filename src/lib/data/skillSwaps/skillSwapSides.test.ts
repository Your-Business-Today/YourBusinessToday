import { describe, expect, it } from 'vitest';
import type { OrganisationVisitor } from '$lib/data/organisationAccess';
import type { SkillSwapAd, SkillSwapOffer } from './skillSwap';
import { acceptedOfferOf, offersSeenBy, swapsForOrganisation } from './skillSwapSides';

const poster = 'org-roofing';
const gutters = 'org-gutters';
const windows = 'org-windows';
const ad: SkillSwapAd = { id: 'ad1', organisationId: poster, tradingName: 'Roofs', offering: 'I will paint your roof', area: 'Bristol', postedAt: '', closedAt: null, acceptedOfferId: null };
const offerFrom = (organisationId: string): SkillSwapOffer => ({ id: `offer-${organisationId}`, adId: ad.id, organisationId, tradingName: organisationId, offering: 'I will clean your gutters', offeredAt: '' });
const offers = [offerFrom(gutters), offerFrom(windows)];

function visitorOn(organisationId: string, isManager: boolean): OrganisationVisitor {
	return { accountId: 'a1', isStaff: false, organisationMemberships: [{ organisationId, accountId: 'a1', isManager }] };
}

describe('the two sides of a skill swap', () => {
	it('lets a manager or staff swap for an organisation, never a plain member', () => {
		expect(swapsForOrganisation(visitorOn(poster, true), poster)).toBe(true);
		expect(swapsForOrganisation(visitorOn(poster, false), poster)).toBe(false);
		expect(swapsForOrganisation({ accountId: 'a2', isStaff: true, organisationMemberships: [] }, poster)).toBe(true);
	});

	it('shows the poster every offer and anyone else only their own', () => {
		expect(offersSeenBy(visitorOn(poster, false), ad, offers)).toEqual(offers);
		expect(offersSeenBy(visitorOn(gutters, false), ad, offers)).toEqual([offerFrom(gutters)]);
		expect(offersSeenBy(visitorOn('org-elsewhere', true), ad, offers)).toEqual([]);
	});

	it('names the accepted offer once the ad has swapped', () => {
		expect(acceptedOfferOf(ad, offers)).toBeNull();
		expect(acceptedOfferOf({ ...ad, acceptedOfferId: `offer-${windows}` }, offers)).toEqual(offerFrom(windows));
	});
});
