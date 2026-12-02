import { mostPickedListed, readPickedProspects } from '$lib/server/pickedProspects/readPickedProspects';
import { pickedListings } from '$lib/data/pickedProspects/pickedListing';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	const prospects = await readPickedProspects(locals.supabase, pickedListings.all, mostPickedListed);
	return { prospects };
};
