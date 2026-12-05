import type { SupabaseClient } from '@supabase/supabase-js';
import { movedToPlace, movedToTop, readPlace } from '$lib/data/coverage/readingOrder';
import { readingQueueOf } from '$lib/data/coverage/coverQueue';
import { readQueuedDistricts, saveReadingOrder } from './districtCoverWriter';

const notInTheOrder = 'That district is not in the reading order: it is covered, or in no territory.';

async function readQueuedOutcodes(supabase: SupabaseClient): Promise<string[]> {
	const queue = readingQueueOf(await readQueuedDistricts(supabase));
	return queue.map((district) => district.outcode);
}

/** Brings the districts named to the top of the reading order, so they are read before the rest. */
export async function moveDistrictsToTop(supabase: SupabaseClient, moving: string[]): Promise<void> {
	const outcodes = await readQueuedOutcodes(supabase);
	await saveReadingOrder(supabase, movedToTop(outcodes, moving));
}

/** Moves one district to the place asked for, and answers the refusal when the district or the place is not in the order. */
export async function moveDistrictToPlace(supabase: SupabaseClient, outcode: string, placeText: string): Promise<string | null> {
	const outcodes = await readQueuedOutcodes(supabase);
	if (!outcodes.includes(outcode)) return notInTheOrder;
	const place = readPlace(placeText, outcodes.length);
	if (typeof place === 'string') return place;
	await saveReadingOrder(supabase, movedToPlace(outcodes, outcode, place));
	return null;
}
