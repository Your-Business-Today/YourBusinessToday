import type { SupabaseClient } from '@supabase/supabase-js';
import type { SkillSwapAd, SkillSwapOffer } from '$lib/data/skillSwaps/skillSwap';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import {
	skillSwapAdColumns,
	skillSwapAdsTable,
	skillSwapOfferColumns,
	skillSwapOffersTable,
	toSkillSwapAd,
	toSkillSwapOffer,
	type SkillSwapAdRow,
	type SkillSwapOfferRow
} from './skillSwapRecord';

/** The ads still taking offers, the newest first; none until the board's tables exist. */
export async function readOpenSkillSwapAds(supabase: SupabaseClient): Promise<SkillSwapAd[]> {
	const { data, error } = await supabase.from(skillSwapAdsTable).select(skillSwapAdColumns).is('closed_at', null).order('posted_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as unknown as SkillSwapAdRow[]).map(toSkillSwapAd);
}

/** One ad, open or swapped; null when there is none. */
export async function readSkillSwapAd(supabase: SupabaseClient, adId: string): Promise<SkillSwapAd | null> {
	const { data, error } = await supabase.from(skillSwapAdsTable).select(skillSwapAdColumns).eq('id', adId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return data === null ? null : toSkillSwapAd(data as unknown as SkillSwapAdRow);
}

/** Every offer made on one ad, the oldest first. */
export async function readSkillSwapOffers(supabase: SupabaseClient, adId: string): Promise<SkillSwapOffer[]> {
	const { data, error } = await supabase.from(skillSwapOffersTable).select(skillSwapOfferColumns).eq('ad_id', adId).order('offered_at');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as unknown as SkillSwapOfferRow[]).map(toSkillSwapOffer);
}
