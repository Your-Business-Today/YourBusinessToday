import { approachFormActions } from '$lib/server/approaches/approachFormActions';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { longestPickSeconds, pickMoreFormActions } from '$lib/server/pickedProspects/pickMoreFormAction';
import { pickedProspectFormActions } from '$lib/server/pickedProspects/pickedProspectFormActions';
import { loadProspectingPage } from '$lib/server/prospecting/loadProspectingPage';
import type { Actions, PageServerLoad } from './$types';

export const config = { maxDuration: longestPickSeconds };

/** The pipeline is Your Business Today's own, so only its staff see it; anyone else with Sales sees the pages alone. */
export const load: PageServerLoad = async ({ locals }) => {
	const flags = await getProfileFlags(locals.supabase);
	const isPipelineVisible = (flags.isStaff || flags.isAdmin) && !flags.isRestricted;
	if (!isPipelineVisible) return { pipeline: null, isAdmin: false };
	return { pipeline: await loadProspectingPage(locals.supabase), isAdmin: flags.isAdmin };
};

export const actions: Actions = { ...approachFormActions, ...pickMoreFormActions, ...pickedProspectFormActions };
