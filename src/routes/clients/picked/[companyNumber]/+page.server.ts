import { error } from '@sveltejs/kit';
import { approachFormActions } from '$lib/server/approaches/approachFormActions';
import { testLabelFormActions } from '$lib/server/approaches/testLabelFormActions';
import { contextFormActions } from '$lib/server/prospectContext/contextFormActions';
import { holdDirectorFormActions } from '$lib/server/pickedProspects/holdDirectorFormAction';
import { loadPickedFirm } from '$lib/server/pickedProspects/loadPickedFirm';
import { pickedProspectFormActions } from '$lib/server/pickedProspects/pickedProspectFormActions';
import { readPickedProspect } from '$lib/server/pickedProspects/readPickedProspects';
import { linkFormActions } from '$lib/server/prospectLinks/linkFormActions';
import { replyFormActions } from '$lib/server/preOnboarding/replyFormActions';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

/** A picked firm's own page: its directors, what we hold on them, the warmest way in and its drafts. Staff only. */
export const load: PageServerLoad = async ({ locals, params }) => {
	await requireStaff(locals);
	const prospect = await readPickedProspect(locals.supabase, params.companyNumber);
	if (prospect === null) error(notFound, 'YBT has not picked that firm');
	return loadPickedFirm(locals.supabase, prospect);
};

export const actions: Actions = { ...linkFormActions, ...approachFormActions, ...testLabelFormActions, ...contextFormActions, ...replyFormActions, ...pickedProspectFormActions, ...holdDirectorFormActions };
