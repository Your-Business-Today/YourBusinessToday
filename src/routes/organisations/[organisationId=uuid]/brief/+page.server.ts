import { fail } from '@sveltejs/kit';
import { ukToday } from '$lib/data/ukClock';
import { briefEmailChoiceSentence, briefEmailChoiceWords, validateBriefEmailChoice } from '$lib/data/morningBrief/briefEmailChoiceWords';
import { requireOrganisationAccess } from '$lib/server/auth/requireOrganisationAccess';
import { readBriefEmailChoice, saveBriefEmailChoice } from '$lib/server/morningBrief/briefEmailChoice';
import { readMorningBrief } from '$lib/server/morningBrief/readMorningBrief';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
	const serviceSupabase = supabaseServiceClient();
	const reader = { organisationId: organisation.id, accountId: visitor.accountId };
	const [brief, isEmailChosen] = await Promise.all([
		readMorningBrief(serviceSupabase, { visitor, organisation, today: ukToday() }),
		readBriefEmailChoice(serviceSupabase, reader)
	]);
	return { brief, isEmailChosen, briefOrganisation: { id: organisation.id, name: organisation.name } };
};

export const actions = {
	chooseEmail: async ({ locals, params, request }) => {
		const { organisation, visitor } = await requireOrganisationAccess(locals, params.organisationId);
		const formData = await request.formData();
		const isChosen = validateBriefEmailChoice(formData.get('isChosen'));
		if (isChosen === null) return fail(400, { message: briefEmailChoiceWords.refusal });
		await saveBriefEmailChoice(supabaseServiceClient(), { organisationId: organisation.id, accountId: visitor.accountId }, isChosen);
		return { message: briefEmailChoiceSentence(isChosen, organisation.name) };
	}
} satisfies Actions;
