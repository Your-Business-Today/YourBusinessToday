import { firmCardFormActions } from '$lib/server/pipeline/firmCardFormActions';
import { contextFormActions } from '$lib/server/prospectContext/contextFormActions';
import { lineUpFormActions } from '$lib/server/approachLineUp/lineUpFormActions';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { loadPipelinePage } from '$lib/server/pipeline/loadPipelinePage';
import { pickMoreFormActions } from '$lib/server/pickedProspects/pickMoreFormAction';
import { readPickMoreRun } from '$lib/server/pickedProspects/readPickMoreRun';
import { readTestResults } from '$lib/server/approaches/readTestResults';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { heldReplyFormActions } from '$lib/server/receivedReplies/heldReplyFormActions';
import { findHeldReplies } from '$lib/server/receivedReplies/findHeldReplies';
import type { Actions, PageServerLoad } from './$types';

/** Every picked firm by stage, one firm open to its findings beside its email. Staff only. */
export const load: PageServerLoad = async ({ locals, url }) => {
	await requireStaff(locals);
	const [page, flags, pickMoreRun, testResults, heldReplies] = await Promise.all([
		loadPipelinePage(locals.supabase, url),
		getProfileFlags(locals.supabase),
		readPickMoreRun(),
		readTestResults(locals.supabase),
		findHeldReplies(locals.supabase)
	]);
	return { ...page, isAdmin: flags.isAdmin, pickMoreRun, testResults, heldReplies };
};

export const actions: Actions = { ...firmCardFormActions, ...lineUpFormActions, ...contextFormActions, ...pickMoreFormActions, ...heldReplyFormActions };
