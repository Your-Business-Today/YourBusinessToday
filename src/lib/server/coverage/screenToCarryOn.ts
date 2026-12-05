import type { SupabaseClient } from '@supabase/supabase-js';
import { askedDistrict, nextDistrictInOrder, type QueuedDistrict } from '$lib/data/coverage/coverQueue';
import { markCoverStarted, readQueuedDistricts } from './districtCoverWriter';
import { prospectPicking } from '$lib/data/pickedProspects/pickedProspectRules';
import { readOldestUnfinishedScreen, readUnfinishedScreenOfDistrict, startDistrictScreen } from '$lib/server/cashScreens/cashScreenWriter';
import type { CashScreen } from '$lib/server/cashScreens/cashScreenRecord';

/**
 * The screen to read more of now, or null when all the ground is covered: the district someone asked for most recently,
 * then the screen left unfinished longest, then the next district in order, whose screen is started here.
 */
export async function screenToCarryOn(supabase: SupabaseClient): Promise<CashScreen | null> {
	const districts = await readQueuedDistricts(supabase);
	const asked = askedDistrict(districts);
	if (asked !== null) return screenOfDistrict(supabase, asked);
	const unfinished = await readOldestUnfinishedScreen(supabase);
	if (unfinished !== null) return unfinished;
	const next = nextDistrictInOrder(districts);
	return next === null ? null : screenOfDistrict(supabase, next);
}

async function screenOfDistrict(supabase: SupabaseClient, district: QueuedDistrict): Promise<CashScreen> {
	const underWay = await readUnfinishedScreenOfDistrict(supabase, district.outcode);
	if (underWay !== null) return underWay;
	const screen = await startDistrictScreen(supabase, district.territoryId, district.outcode, prospectPicking.leastCash);
	await markCoverStarted(supabase, district.outcode);
	return screen;
}
