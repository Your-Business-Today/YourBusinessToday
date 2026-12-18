import { companyFilterOf } from '$lib/data/companyFilter';
import { getPickableOrganisations } from '$lib/server/organisations/leadOrganisations';
import { readWaitingOnMeAnswer } from '$lib/server/mcp/actions/waitingOnMeAnswer';
import { readWaitingOnYouScope } from '$lib/server/waitingOnYou/waitingOnYouScope';
import { requireSignedInCaller } from '$lib/server/waitingOnYou/signedInCaller';
import { requireUser } from '$lib/server/auth/requireUser';
import { waitingOnYouPageOf } from '$lib/server/waitingOnYou/waitingOnYouPage';
import { seenActions } from './seenActions';
import type { Actions, PageServerLoad } from './$types';

const titleNameFromAccount = null;

export const load: PageServerLoad = async ({ locals, url }) => {
	const user = await requireUser(locals);
	const { supabase } = locals;
	const caller = await requireSignedInCaller(user.id);
	const [scope, organisations] = await Promise.all([readWaitingOnYouScope(supabase, caller, url), getPickableOrganisations(supabase)]);
	const answer = await readWaitingOnMeAnswer(caller, titleNameFromAccount, scope);
	const companyFilter = companyFilterOf(organisations, scope.organisation);
	return { waiting: waitingOnYouPageOf(answer, scope), companyFilter };
};

export const actions = { ...seenActions } satisfies Actions;
