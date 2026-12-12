import { addressFormActions } from '$lib/server/approaches/addressFormActions';
import { approachFormActions } from '$lib/server/approaches/approachFormActions';
import { contextFormActions } from '$lib/server/prospectContext/contextFormActions';
import { lineUpFormActions } from '$lib/server/approachLineUp/lineUpFormActions';
import { linkFormActions } from '$lib/server/prospectLinks/linkFormActions';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { loadPipelinePage } from '$lib/server/pipeline/loadPipelinePage';
import { pickMoreFormActions } from '$lib/server/pickedProspects/pickMoreFormAction';
import { readPickMoreRun } from '$lib/server/pickedProspects/readPickMoreRun';
import { pickedProspectFormActions } from '$lib/server/pickedProspects/pickedProspectFormActions';
import { replyFormActions } from '$lib/server/preOnboarding/replyFormActions';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { Actions, PageServerLoad } from './$types';

/** Every picked firm by stage, one firm open to its findings beside its email. Staff only. */
export const load: PageServerLoad = async ({ locals, url }) => {
	await requireStaff(locals);
	const [page, flags, pickMoreRun] = await Promise.all([loadPipelinePage(locals.supabase, url), getProfileFlags(locals.supabase), readPickMoreRun()]);
	return { ...page, isAdmin: flags.isAdmin, pickMoreRun };
};

export const actions: Actions = { ...linkFormActions, ...approachFormActions, ...addressFormActions, ...lineUpFormActions, ...contextFormActions, ...replyFormActions, ...pickMoreFormActions, ...pickedProspectFormActions };
