import { loadDocumentReading } from '$lib/server/projectDocuments/documentPageLoads';
import { reachProductPage } from '$lib/server/projectDocuments/documentPageOwner';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { signingPageActions } from '$lib/server/documentSigning/signingPageActions';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const { locals, params } = event;
	const { project } = await requireProjectAccess(locals, params.projectId);
	return { project, ...(await loadDocumentReading(reachProductPage, event)) };
};

export const actions = signingPageActions(reachProductPage) satisfies Actions;
