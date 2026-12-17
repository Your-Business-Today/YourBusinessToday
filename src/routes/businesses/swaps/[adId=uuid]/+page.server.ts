import { error, fail } from '@sveltejs/kit';
import { skillSwapFields } from '$lib/data/skillSwaps/skillSwap';
import { acceptedOfferOf, offersSeenBy, swapsForOrganisation } from '$lib/data/skillSwaps/skillSwapSides';
import { readSignedInVisitor } from '$lib/server/businessProfiles/readSignedInVisitor';
import { acceptSkillSwapOffer } from '$lib/server/skillSwaps/acceptSkillSwapOffer';
import { offerOnSkillSwapAd } from '$lib/server/skillSwaps/offerOnSkillSwapAd';
import { readSkillSwapAd, readSkillSwapOffers } from '$lib/server/skillSwaps/readSkillSwaps';
import { tradingBusinessesOf } from '$lib/server/skillSwaps/tradingBusinesses';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, params }) => {
	const visitor = await readSignedInVisitor(locals);
	const ad = await readSkillSwapAd(locals.supabase, params.adId);
	if (ad === null) error(notFound, 'Skill swap ad not found');
	const [allOffers, tradingBusinesses] = await Promise.all([readSkillSwapOffers(locals.supabase, ad.id), tradingBusinessesOf(locals.supabase, visitor)]);
	const offers = offersSeenBy(visitor, ad, allOffers);
	const isOpen = ad.closedAt === null;
	const offeredBy = new Set([ad.organisationId, ...offers.map(({ organisationId }) => organisationId)]);
	const offerChoices = isOpen ? tradingBusinesses.filter(({ organisationId }) => !offeredBy.has(organisationId)) : [];
	const canAccept = isOpen && swapsForOrganisation(visitor, ad.organisationId);
	return { ad, offers, accepted: acceptedOfferOf(ad, offers), offerChoices, canAccept };
};

export const actions = {
	offer: async ({ locals, params, request }) => {
		const visitor = await readSignedInVisitor(locals);
		const given = Object.fromEntries(await request.formData());
		const offered = await offerOnSkillSwapAd(locals.supabase, visitor, params.adId, String(given[skillSwapFields.organisationId] ?? ''), given);
		if ('refusal' in offered) return fail(400, { message: offered.refusal });
		return {};
	},
	accept: async ({ locals, params, request }) => {
		const visitor = await readSignedInVisitor(locals);
		const given = Object.fromEntries(await request.formData());
		const accepted = await acceptSkillSwapOffer(locals.supabase, visitor, params.adId, String(given[skillSwapFields.offerId] ?? ''));
		if ('refusal' in accepted) return fail(400, { message: accepted.refusal });
		return {};
	}
} satisfies Actions;
