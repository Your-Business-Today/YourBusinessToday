import { fail } from '@sveltejs/kit';
import { validateRecordId } from '$lib/data/isUuid';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { yourBusinessTodayOrganisationId } from '$lib/server/organisations/yourBusinessTodayOrganisation';
import { isRefusal } from '$lib/server/portal/portalFormReading';
import { describeLinkedBusiness } from '$lib/data/selfDeclaredBusiness/linkedBusinessSentence';
import {
	addSelfConnectedAsLead,
	linkSelfConnectedToLead,
	type LinkedSelfConnectedBusiness
} from '$lib/server/selfDeclaredBusiness/linkSelfConnectedBusiness';
import type { Refusal } from '$lib/server/portal/portalFormReading';
import type { Actions } from './$types';

const badRequest = 400;

function answer(linked: LinkedSelfConnectedBusiness | Refusal) {
	if (isRefusal(linked)) return fail(badRequest, { message: linked.refusal });
	return { message: describeLinkedBusiness(linked) };
}

export const selfConnectedActions: Actions = {
	linkSelfConnected: async ({ locals, request }) => {
		const user = await requireStaff(locals);
		const formData = await request.formData();
		const organisationId = String(formData.get('organisationId') ?? '');
		const clientId = String(formData.get('clientId') ?? '');
		const refusal = validateRecordId('organisationId', organisationId) ?? validateRecordId('clientId', clientId);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return answer(await linkSelfConnectedToLead({ organisationId, clientId, actorAccountId: user.id }));
	},
	addSelfConnectedAsLead: async ({ locals, request }) => {
		const user = await requireStaff(locals);
		const organisationId = String((await request.formData()).get('organisationId') ?? '');
		const refusal = validateRecordId('organisationId', organisationId);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		const keptByOrganisationId = await yourBusinessTodayOrganisationId(locals.supabase);
		const addition = { supabase: locals.supabase, organisationId, keptByOrganisationId, actorAccountId: user.id };
		return answer(await addSelfConnectedAsLead(addition));
	}
};
