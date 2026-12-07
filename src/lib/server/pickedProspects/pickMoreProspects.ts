import type { SupabaseClient } from '@supabase/supabase-js';
import { carryOnCashScreen } from '$lib/server/cashScreens/carryOnCashScreen';
import { countPickedProspects } from './pickedProspectWriter';
import { getPatch } from '$lib/server/patches/getPatch';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { mostPickedListed, readPickedProspects } from './readPickedProspects';
import { pickedListings } from '$lib/data/pickedProspects/pickedListing';
import { pickMorePickingMilliseconds } from '$lib/data/pickedProspects/pickMoreTiming';
import { pickProspectsWithin } from './pickProspects';
import { prospectPickingSource } from '$lib/server/watch/prospectPickingSource';
import { screenToCarryOn } from '$lib/server/coverage/screenToCarryOn';
import { runWatchSource } from '$lib/server/watch/runWatchSource';
import type { WatchSource } from '$lib/server/watch/watchSource';
import type { PickMoreReport, ScreenReadForPicking } from '$lib/data/pickedProspects/pickMoreAnswer';

/** The morning's picker under its own name, so it carries on from the same marker, given only the time a person waits. */
const pickerForNow: WatchSource = { ...prospectPickingSource, run: pickProspectsWithin(pickMorePickingMilliseconds) };

/**
 * Picks more firms now rather than waiting for the morning: reads more of the screen whose turn it is in the covering order, so more accounts
 * are kept, then runs the morning's own picker from where it last stopped. A firm picked before is never picked again.
 */
export async function pickMoreProspects(supabase: SupabaseClient, stopReadingAt: number): Promise<PickMoreReport> {
	const screenRead = await readMoreOfWaitingScreen(supabase, stopReadingAt);
	const pickedBefore = await countPickedProspects(supabase);
	await runWatchSource(supabase, pickerForNow);
	const newlyPickedCount = (await countPickedProspects(supabase)) - pickedBefore;
	const isAnyNew = newlyPickedCount > 0;
	const newlyPicked = isAnyNew ? await readPickedProspects(supabase, pickedListings.all, Math.min(newlyPickedCount, mostPickedListed)) : [];
	return { screenRead, newlyPickedCount, newlyPicked, isCompaniesHouseConfigured: isCompaniesHouseConfigured() };
}

/** One turn at the screen whose turn it is, or null when all the ground is covered or Companies House cannot be read. */
async function readMoreOfWaitingScreen(supabase: SupabaseClient, stopReadingAt: number): Promise<ScreenReadForPicking | null> {
	if (!isCompaniesHouseConfigured()) return null;
	const screen = await screenToCarryOn(supabase);
	if (screen === null) return null;
	const territory = await getPatch(supabase, screen.patchId);
	const turn = await carryOnCashScreen(supabase, screen, stopReadingAt);
	return { ...turn, territoryName: territory?.name ?? 'a territory' };
}
