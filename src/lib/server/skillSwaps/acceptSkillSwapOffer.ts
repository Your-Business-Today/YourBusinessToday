import type { SupabaseClient } from '@supabase/supabase-js';
import type { OrganisationVisitor } from '$lib/data/organisationAccess';
import { skillSwapRefusals, type SkillSwapAd } from '$lib/data/skillSwaps/skillSwap';
import { swapsForOrganisation } from '$lib/data/skillSwaps/skillSwapSides';
import { readSkillSwapAd, readSkillSwapOffers } from './readSkillSwaps';
import { skillSwapAdColumns, skillSwapAdsTable, toSkillSwapAd, type SkillSwapAdRow } from './skillSwapRecord';

function adRefusal(poster: OrganisationVisitor, ad: SkillSwapAd | null): string | null {
	if (ad === null) return skillSwapRefusals.noSuchAd;
	if (!swapsForOrganisation(poster, ad.organisationId)) return skillSwapRefusals.notThePoster;
	return ad.closedAt === null ? null : skillSwapRefusals.adClosed;
}

/** The poster accepts one offer, which closes the ad: the one command the ad's page and the connector both run. */
export async function acceptSkillSwapOffer(
	supabase: SupabaseClient,
	poster: OrganisationVisitor,
	adId: string,
	offerId: string
): Promise<SkillSwapAd | { refusal: string }> {
	const refusal = adRefusal(poster, await readSkillSwapAd(supabase, adId));
	if (refusal !== null) return { refusal };
	const offers = await readSkillSwapOffers(supabase, adId);
	const isOfferOnTheAd = offers.some((offer) => offer.id === offerId);
	if (!isOfferOnTheAd) return { refusal: skillSwapRefusals.noSuchOffer };
	const closing = { accepted_offer_id: offerId, closed_at: new Date().toISOString() };
	const { data, error } = await supabase.from(skillSwapAdsTable).update(closing).eq('id', adId).is('closed_at', null).select(skillSwapAdColumns).maybeSingle();
	if (error) throw error;
	if (data === null) return { refusal: skillSwapRefusals.adClosed };
	return toSkillSwapAd(data as unknown as SkillSwapAdRow);
}
