import { fail } from '@sveltejs/kit';
import { pageKeepingWords } from '$lib/data/businessBrainPageKeeping';
import { markPageChecked } from '$lib/server/businessBrain/pageKeeping/markPageChecked';
import { retirePage } from '$lib/server/businessBrain/pageKeeping/retirePage';
import { validatePageCheck, validatePageRetirement } from '$lib/server/businessBrain/pageKeeping/validatePageKeeping';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { requireUser } from '$lib/server/auth/requireUser';
import type { Actions } from './$types';

const badRequest = 400;
const brainModule = 'business_brain';

export const pageKeepingActions = {
	checkPage: async ({ locals, params, request }) => {
		const { organisation } = await requireOrganisationModule(locals, params.organisationId, brainModule);
		const given = Object.fromEntries(await request.formData());
		const check = validatePageCheck({ ...given, pageId: params.pageId });
		if (typeof check === 'string') return fail(badRequest, { message: check });
		const refusal = await markPageChecked(locals.supabase, organisation.id, check);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: pageKeepingWords.checked };
	},
	retirePage: async ({ locals, params, request }) => {
		const user = await requireUser(locals);
		const { organisation } = await requireOrganisationModule(locals, params.organisationId, brainModule);
		const given = Object.fromEntries(await request.formData());
		const retirement = validatePageRetirement({ ...given, pageId: params.pageId });
		if (typeof retirement === 'string') return fail(badRequest, { message: retirement });
		const refusal = await retirePage(locals.supabase, { organisationId: organisation.id, accountId: user.id }, retirement);
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: pageKeepingWords.retired };
	}
} satisfies Actions;
