import { fail, redirect } from '@sveltejs/kit';
import { validateDisplayName } from '$lib/data/displayNameRules';
import { getDisplayName } from '$lib/server/auth/getDisplayName';
import { requireUser } from '$lib/server/auth/requireUser';
import { saveDisplayName } from '$lib/server/auth/saveDisplayName';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireUser(locals);
	const secondStep = await locals.readSecondStep();
	return {
		displayName: await getDisplayName(locals.supabase),
		secondStepMethod: secondStep.method
	};
};

export const actions: Actions = {
	signOut: async ({ locals }) => {
		const { auth } = locals.supabase;
		await auth.signOut();
		redirect(303, '/');
	},
	saveDisplayName: async ({ locals, request }) => {
		await requireUser(locals);
		const formData = await request.formData();
		const displayName = String(formData.get('displayName') ?? '').trim();
		const refusal = validateDisplayName(displayName);
		if (refusal !== null) return fail(400, { message: refusal });
		await saveDisplayName(locals.supabase, displayName);
		return { message: 'Profile saved.' };
	}
};
