import { fail } from '@sveltejs/kit';
import { markNewsStory } from '$lib/server/news/markNewsStory';
import { raiseNewsStory } from '$lib/server/news/raiseNewsStory';
import { requirePortalNews } from '$lib/server/portal/requirePortalNews';
import { portalRaiseProjects, raiseStoryAsPortalRequest } from '$lib/server/portal/portalRaiseProjects';
import { formValues, isRefusal } from '$lib/server/portal/portalFormReading';
import { validateStoryRaise } from '$lib/data/news/storyRaiseRules';
import type { Actions } from './$types';

const badRequest = 400;

export const portalNewsActions = {
	markStory: async ({ locals, request }) => {
		const { organisationId, accountId, service } = await requirePortalNews(locals);
		const formData = Object.fromEntries(await request.formData());
		const marked = await markNewsStory(service, { organisationId, accountId }, formData);
		if (typeof marked === 'string') return fail(badRequest, { message: marked });
		return {};
	},
	raiseStory: async ({ locals, request }) => {
		const { visitor, organisationId, accountId, service } = await requirePortalNews(locals);
		const projects = await portalRaiseProjects(locals.supabase, visitor.clientId);
		const raise = validateStoryRaise(formValues(await request.formData()), projects);
		if (typeof raise === 'string') return fail(badRequest, { message: raise });
		const raiseTask = raiseStoryAsPortalRequest(accountId, visitor);
		const raised = await raiseNewsStory(service, { organisationId, accountId }, raise, raiseTask);
		if (isRefusal(raised)) return fail(badRequest, { message: raised.refusal });
		return raised;
	}
} satisfies Actions;
