import type { SupabaseClient } from '@supabase/supabase-js';
import type { OrganisationVisitor } from '$lib/data/organisationAccess';
import { skillSwapRefusals, type SkillSwapAd } from '$lib/data/skillSwaps/skillSwap';
import { validateSkillSwapAd } from '$lib/data/skillSwaps/skillSwapRules';
import { skillSwapAdColumns, skillSwapAdsTable, toSkillSwapAd, type SkillSwapAdRow } from './skillSwapRecord';
import { tradingBusiness } from './tradingBusinesses';

/** Puts a business's ad on the board: the one command the board's form and the connector both run. */
export async function postSkillSwapAd(
	supabase: SupabaseClient,
	poster: OrganisationVisitor,
	organisationId: string,
	given: Record<string, unknown>
): Promise<SkillSwapAd | { refusal: string }> {
	const ad = validateSkillSwapAd(given);
	if ('refusal' in ad) return ad;
	const business = await tradingBusiness(supabase, poster, organisationId);
	if (business === null) return { refusal: skillSwapRefusals.notTrading };
	const row = { organisation_id: organisationId, ...ad, posted_by: poster.accountId };
	const { data, error } = await supabase.from(skillSwapAdsTable).insert(row).select(skillSwapAdColumns).single();
	if (error) throw error;
	return toSkillSwapAd(data as unknown as SkillSwapAdRow);
}
