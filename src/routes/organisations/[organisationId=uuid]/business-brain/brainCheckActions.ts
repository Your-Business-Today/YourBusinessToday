import { fail } from '@sveltejs/kit';
import { brainCheckWords } from '$lib/data/brainCheck';
import { keepCheckCandidate } from '$lib/server/businessBrain/brainCheck/keepCheckCandidate';
import { validateCheckKeep } from '$lib/server/businessBrain/brainCheck/validateCheckKeep';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { requireUser } from '$lib/server/auth/requireUser';
import type { Actions } from './$types';

const badRequest = 400;
const brainModule = 'business_brain';

export const brainCheckActions = {
	keepCandidate: async ({ locals, params, request }) => {
		const user = await requireUser(locals);
		const { organisation } = await requireOrganisationModule(locals, params.organisationId, brainModule);
		const keep = validateCheckKeep(Object.fromEntries(await request.formData()));
		if (typeof keep === 'string') return fail(badRequest, { message: keep });
		const refusal = await keepCheckCandidate(locals.supabase, { organisationId: organisation.id, accountId: user.id }, keep);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: brainCheckWords.kept };
	}
} satisfies Actions;
