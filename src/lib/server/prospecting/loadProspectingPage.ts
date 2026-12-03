import type { SupabaseClient } from '@supabase/supabase-js';
import { loadApproachesPage, type ApproachesPage } from '$lib/server/approaches/loadApproachesPage';
import { pickedListings } from '$lib/data/pickedProspects/pickedListing';
import { mostPickedListed, readPickedProspects } from '$lib/server/pickedProspects/readPickedProspects';
import { readProspectingCounts } from './readProspectingCounts';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';
import type { ProspectingCounts } from '$lib/data/prospecting/prospectingCounts';

/** The most picked firms Prospecting lists; the rest are on Picked by YBT. */
export const pickedShownOnProspecting = mostPickedListed;

/** Everything Prospecting shows: the counts, the batch waiting for review with its sending, and the newest firms picked. */
export type ProspectingPage = ApproachesPage & { counts: ProspectingCounts; prospects: PickedProspect[] };

export async function loadProspectingPage(supabase: SupabaseClient): Promise<ProspectingPage> {
	const [approachesPage, counts, prospects] = await Promise.all([
		loadApproachesPage(supabase),
		readProspectingCounts(supabase),
		readPickedProspects(supabase, pickedListings.all, pickedShownOnProspecting)
	]);
	return { ...approachesPage, counts, prospects };
}
