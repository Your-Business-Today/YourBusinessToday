import type { SupabaseClient } from '@supabase/supabase-js';
import { openCard } from '$lib/server/pipeline/loadPipelinePage';
import { readPickedFirmDirectors } from './pickedFirmDirectors';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

/** Everything a picked firm's page shows: its Pipeline card full size, and its directors. */
export async function loadPickedFirm(supabase: SupabaseClient, prospect: PickedProspect) {
	const [card, { directors, unreadReason }] = await Promise.all([
		openCard(supabase, prospect.companyNumber),
		readPickedFirmDirectors(supabase, prospect.companyNumber)
	]);
	return { prospect, card, directors, unreadReason };
}
