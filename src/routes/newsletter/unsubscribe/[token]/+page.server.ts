import { error } from '@sveltejs/kit';
import { readUnsubscribeLink, unsubscribeFromNewsletter } from '$lib/server/newsletter/unsubscribeFromNewsletter';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const noSuchLink = 'This link does not name anyone on the list: it may have been copied only in part.';

export const load: PageServerLoad = async ({ params }) => {
	const link = await readUnsubscribeLink(supabaseServiceClient(), params.token);
	if (link === null) error(404, noSuchLink);
	return { hasLeft: link.hasLeft };
};

/** The page's own button and a mail client's one-click unsubscribe both post here. */
export const actions: Actions = {
	default: async ({ params }) => {
		const serviceSupabase = supabaseServiceClient();
		const link = await readUnsubscribeLink(serviceSupabase, params.token);
		if (link === null) error(404, noSuchLink);
		await unsubscribeFromNewsletter(serviceSupabase, link);
		return { hasLeft: true };
	}
};
