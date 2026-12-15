import { readBrainOfClient } from '$lib/server/portal/leadView/readClientBrain';
import { requireLinkedPortalVisitor } from '$lib/server/portal/requireLinkedPortalVisitor';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (page) => {
	const visitor = await requireLinkedPortalVisitor(page);
	const brain = await readBrainOfClient(visitor.clientId);
	return { visitor, brain };
};
