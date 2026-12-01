import { error } from '@sveltejs/kit';
import { optOutOfApproaches, readStopLink } from '$lib/server/approaches/optOutOfApproaches';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const noSuchLink = 'This link does not stop anything: it may have been copied only in part.';

export const load: PageServerLoad = async ({ params }) => {
	const approach = await readStopLink(supabaseServiceClient(), params.token);
	if (approach === null) error(404, noSuchLink);
	return { hasOptedOut: approach.hasOptedOut };
};

export const actions: Actions = {
	stop: async ({ params }) => {
		const serviceSupabase = supabaseServiceClient();
		const approach = await readStopLink(serviceSupabase, params.token);
		if (approach === null) error(404, noSuchLink);
		await optOutOfApproaches(serviceSupabase, approach);
		return { hasOptedOut: true };
	}
};
