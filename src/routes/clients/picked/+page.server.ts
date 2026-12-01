import { mostPickedListed, readPickedProspects } from '$lib/server/pickedProspects/readPickedProspects';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	const isNeedingEmailOnly = false;
	const prospects = await readPickedProspects(locals.supabase, isNeedingEmailOnly, mostPickedListed);
	return { prospects };
};
