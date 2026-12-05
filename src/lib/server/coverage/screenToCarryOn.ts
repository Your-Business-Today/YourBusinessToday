import type { SupabaseClient } from '@supabase/supabase-js';
import { readingQueueOf, type QueuedDistrict } from '$lib/data/coverage/coverQueue';
import { markCoverStarted, readQueuedDistricts } from './districtCoverWriter';
import { prospectPicking } from '$lib/data/pickedProspects/pickedProspectRules';
import { readOldestNarrowedScreen, readUnfinishedScreenOfDistrict, startDistrictScreen } from '$lib/server/cashScreens/cashScreenWriter';
import type { CashScreen } from '$lib/server/cashScreens/cashScreenRecord';

/**
 * The screen to read more of now, or null when all the ground is covered: a screen someone narrowed to a sector or a
 * trade, the one asked for longest ago first, then the district first in the reading order, whose screen is started here.
 */
export async function screenToCarryOn(supabase: SupabaseClient): Promise<CashScreen | null> {
	const narrowed = await readOldestNarrowedScreen(supabase);
	if (narrowed !== null) return narrowed;
	const [firstToRead] = readingQueueOf(await readQueuedDistricts(supabase));
	return firstToRead === undefined ? null : screenOfDistrict(supabase, firstToRead);
}

async function screenOfDistrict(supabase: SupabaseClient, district: QueuedDistrict): Promise<CashScreen> {
	const underWay = await readUnfinishedScreenOfDistrict(supabase, district.outcode);
	if (underWay !== null) return underWay;
	const screen = await startDistrictScreen(supabase, district.territoryId, district.outcode, prospectPicking.leastCash);
	await markCoverStarted(supabase, district.outcode);
	return screen;
}
