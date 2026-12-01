import { fail } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { getProjectsOfOrganisation } from '$lib/server/projects/getProjectsOfOrganisation';
import { markNewsStory } from '$lib/server/news/markNewsStory';
import { raiseNewsStory } from '$lib/server/news/raiseNewsStory';
import { raiseStoryOnOrganisationProject } from '$lib/server/news/raiseStoryOnOrganisationProject';
import { formValues, isRefusal } from '$lib/server/portal/portalFormReading';
import { validateStoryRaise } from '$lib/data/news/storyRaiseRules';
import type { RequestEvent } from '@sveltejs/kit';
import type { Actions } from './$types';

const badRequest = 400;

async function requireNewsReader({ locals, params }: Pick<RequestEvent, 'locals' | 'params'>) {
	const organisationId = params.organisationId ?? '';
	const { user } = await requireOrganisationModule(locals, organisationId, 'news');
	return { organisationId, accountId: user.id };
}

export const newsStoryFormActions = {
	markStory: async ({ locals, params, request }) => {
		const reader = await requireNewsReader({ locals, params });
		const formData = Object.fromEntries(await request.formData());
		const marked = await markNewsStory(locals.supabase, reader, formData);
		if (typeof marked === 'string') return fail(badRequest, { message: marked });
		return {};
	},
	raiseStory: async ({ locals, params, request }) => {
		const reader = await requireNewsReader({ locals, params });
		const projects = await getProjectsOfOrganisation(locals.supabase, reader.organisationId);
		const raise = validateStoryRaise(formValues(await request.formData()), projects);
		if (typeof raise === 'string') return fail(badRequest, { message: raise });
		const raiseTask = raiseStoryOnOrganisationProject(locals.supabase, reader.accountId);
		const raised = await raiseNewsStory(locals.supabase, reader, raise, raiseTask);
		if (isRefusal(raised)) return fail(badRequest, { message: raised.refusal });
		return raised;
	}
} satisfies Actions;
