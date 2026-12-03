import { longestPickSeconds, pickMoreFormActions } from '$lib/server/pickedProspects/pickMoreFormAction';
import { pickedProspectFormActions } from '$lib/server/pickedProspects/pickedProspectFormActions';
import { mostPickedListed, readPickedProspects } from '$lib/server/pickedProspects/readPickedProspects';
import { pickedListings } from '$lib/data/pickedProspects/pickedListing';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { Actions, PageServerLoad } from './$types';

export const config = { maxDuration: longestPickSeconds };

export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	const prospects = await readPickedProspects(locals.supabase, pickedListings.all, mostPickedListed);
	return { prospects };
};

export const actions: Actions = { ...pickMoreFormActions, ...pickedProspectFormActions };
