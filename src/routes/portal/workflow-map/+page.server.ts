import { readSavingsOfClient } from '$lib/server/portal/leadView/readSavingsOfClient';
import { readClientQuote } from '$lib/server/portal/leadView/readClientQuote';
import { readWorkflowMapForContact } from '$lib/server/workflowMap/readWorkflowMapOfClient';
import { requireLinkedPortalVisitor } from '$lib/server/portal/requireLinkedPortalVisitor';
import { requireUser } from '$lib/server/auth/requireUser';
import { portalWorkflowMapActions } from './portalWorkflowMapActions';
import type { Actions, PageServerLoad } from './$types';

const chosenStationParameter = 'station';

export const load: PageServerLoad = async (page) => {
	const { url, locals } = page;
	const user = await requireUser(locals);
	const visitor = await requireLinkedPortalVisitor(page);
	const [reading, quote, savings] = await Promise.all([
		readWorkflowMapForContact(visitor.clientId, user.id),
		readClientQuote(visitor),
		readSavingsOfClient(visitor.clientId)
	]);
	const chosenStationKey = url.searchParams.get(chosenStationParameter);
	return { visitor, reading, quote, savings, chosenStationKey };
};

export const actions: Actions = portalWorkflowMapActions;
