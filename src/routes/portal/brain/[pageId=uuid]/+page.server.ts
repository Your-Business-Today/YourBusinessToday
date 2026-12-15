import { error } from '@sveltejs/kit';
import { readBrainPageOfClient } from '$lib/server/portal/leadView/readClientBrain';
import { requireLinkedPortalVisitor } from '$lib/server/portal/requireLinkedPortalVisitor';
import type { PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async (page) => {
	const { params } = page;
	const visitor = await requireLinkedPortalVisitor(page);
	const brainPage = await readBrainPageOfClient(visitor.clientId, params.pageId);
	if (brainPage === null) error(notFound, 'Your business brain holds no page by that address.');
	return { visitor, brainPage };
};
