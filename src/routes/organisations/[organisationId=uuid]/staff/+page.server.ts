import { fail, redirect } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { openStaffRegister } from '$lib/server/staff/staffRegisterView';
import { unlinkedLogins } from '$lib/server/staff/unlinkedLogins';
import { addStaffMember } from '$lib/server/staff/addStaffMember';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const staffModule = 'staff';
const seeOther = 303;

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, staffModule);
	const supabase = supabaseServiceClient();
	const view = await openStaffRegister(supabase, {
		organisationId: organisation.id,
		accountId: user.id
	});
	const isDirector = view.isDirector;
	const logins = isDirector ? await unlinkedLogins(supabase, organisation.id, view.register) : [];
	return { people: view.readable, isDirector, logins };
};

export const actions = {
	addPerson: async ({ locals, params, request }) => {
		const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, staffModule);
		const input = Object.fromEntries(await request.formData());
		const keeping = await addStaffMember(supabaseServiceClient(), { organisationId: organisation.id, accountId: user.id }, input);
		if (!keeping.isKept) return fail(400, { refusal: keeping.refusal });
		redirect(seeOther, `/organisations/${organisation.id}/staff/${keeping.staffMemberId}`);
	}
} satisfies Actions;
