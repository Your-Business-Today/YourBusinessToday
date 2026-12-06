import { fail } from '@sveltejs/kit';
import { isRefusal } from '$lib/server/portal/portalFormReading';
import { makeFirstTermsLink } from '$lib/server/leadFirstTerms/makeFirstTermsLink';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { describeMadeLink } from '$lib/server/leadFirstTerms/describeMadeLink';
import type { Actions } from './$types';

const badRequest = 400;

/** Makes the lead's first terms link through the same door as make_lead_first_terms_link. */
export const leadFirstTermsActions: Actions = {
	makeFirstTermsLink: async ({ locals, params }) => {
		const user = await requireStaff(locals);
		const made = await makeFirstTermsLink(locals.supabase, { clientId: params.clientId, actorAccountId: user.id });
		if (isRefusal(made)) return fail(badRequest, { message: made.refusal });
		return { message: describeMadeLink(made) };
	}
};
