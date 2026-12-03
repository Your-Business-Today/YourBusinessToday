import type { SupabaseClient } from '@supabase/supabase-js';
import { draftsByFirm } from '$lib/data/approaches/draftsByFirm';
import { loadApproachesPage } from '$lib/server/approaches/loadApproachesPage';
import { openCard } from '$lib/server/pipeline/loadPipelinePage';
import { readPickedFirmDirectors } from './pickedFirmDirectors';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

/** Everything a picked firm's page shows: its Pipeline card full size, its directors and its drafts waiting. */
export async function loadPickedFirm(supabase: SupabaseClient, prospect: PickedProspect) {
	const [card, { directors, unreadReason }, { approaches }] = await Promise.all([
		openCard(supabase, prospect.companyNumber),
		readPickedFirmDirectors(supabase, prospect.companyNumber),
		loadApproachesPage(supabase)
	]);
	const drafts = draftsByFirm(approaches).get(prospect.companyNumber) ?? [];
	return { prospect, card, directors, unreadReason, drafts };
}
