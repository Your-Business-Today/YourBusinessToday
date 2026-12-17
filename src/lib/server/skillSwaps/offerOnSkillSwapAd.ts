import type { SupabaseClient } from '@supabase/supabase-js';
import type { OrganisationVisitor } from '$lib/data/organisationAccess';
import { skillSwapRefusals, type SkillSwapAd, type SkillSwapOffer } from '$lib/data/skillSwaps/skillSwap';
import { validateSkillSwapOffering } from '$lib/data/skillSwaps/skillSwapRules';
import { readSkillSwapAd } from './readSkillSwaps';
import { skillSwapOfferColumns, skillSwapOffersTable, toSkillSwapOffer, type SkillSwapOfferRow } from './skillSwapRecord';
import { tradingBusiness } from './tradingBusinesses';

const uniqueViolation = '23505';

function adRefusal(ad: SkillSwapAd | null, organisationId: string): string | null {
	if (ad === null) return skillSwapRefusals.noSuchAd;
	if (ad.closedAt !== null) return skillSwapRefusals.adClosed;
	return ad.organisationId === organisationId ? skillSwapRefusals.ownAd : null;
}

/** Offers a business's skill in return for an open ad's work: the one command the ad's page and the connector both run. */
export async function offerOnSkillSwapAd(
	supabase: SupabaseClient,
	offerer: OrganisationVisitor,
	adId: string,
	organisationId: string,
	given: Record<string, unknown>
): Promise<SkillSwapOffer | { refusal: string }> {
	const offering = validateSkillSwapOffering(given);
	if (typeof offering !== 'string') return offering;
	const business = await tradingBusiness(supabase, offerer, organisationId);
	if (business === null) return { refusal: skillSwapRefusals.notTrading };
	const refusal = adRefusal(await readSkillSwapAd(supabase, adId), organisationId);
	if (refusal !== null) return { refusal };
	const row = { ad_id: adId, organisation_id: organisationId, offering, offered_by: offerer.accountId };
	const { data, error } = await supabase.from(skillSwapOffersTable).insert(row).select(skillSwapOfferColumns).single();
	if (error?.code === uniqueViolation) return { refusal: skillSwapRefusals.alreadyOffered };
	if (error) throw error;
	return toSkillSwapOffer(data as unknown as SkillSwapOfferRow);
}
