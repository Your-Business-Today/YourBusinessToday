import { fail } from '@sveltejs/kit';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { readBusinessProfile } from '$lib/server/businessProfiles/readBusinessProfiles';
import { readProfileReviews } from '$lib/server/businessProfiles/readProfileReviews';
import { saveBusinessProfile } from '$lib/server/businessProfiles/saveBusinessProfile';
import { setBusinessProfilePublished } from '$lib/server/businessProfiles/publishBusinessProfile';
import { notAnOrganisationManager } from '$lib/server/mcp/organisationAccess';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation, canManage } = await requireOrganisationAccess(locals, params.organisationId);
	const [profile, reviews] = await Promise.all([readBusinessProfile(locals.supabase, organisation.id), readProfileReviews(locals.supabase, organisation.id)]);
	return { profileOrganisation: { id: organisation.id, name: organisation.name }, profile, reviews, canManage };
};

export const actions = {
	saveProfile: async ({ locals, params, request }) => {
		const { user, organisation, canManage } = await requireOrganisationAccess(locals, params.organisationId);
		if (!canManage) return fail(403, { message: notAnOrganisationManager });
		const given = Object.fromEntries(await request.formData());
		const saved = await saveBusinessProfile(locals.supabase, { organisationId: organisation.id, accountId: user.id }, given);
		if ('refusal' in saved) return fail(400, { message: saved.refusal });
		return {};
	},
	setPublished: async ({ locals, params, request }) => {
		const { organisation, canManage } = await requireOrganisationAccess(locals, params.organisationId);
		if (!canManage) return fail(403, { message: notAnOrganisationManager });
		const formData = await request.formData();
		const published = await setBusinessProfilePublished(locals.supabase, organisation.id, formData.get('isPublished'));
		if ('refusal' in published) return fail(400, { message: published.refusal });
		return {};
	}
} satisfies Actions;
