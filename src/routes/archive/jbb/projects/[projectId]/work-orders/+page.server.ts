import { error } from '@sveltejs/kit';
import { groupingOf } from '$lib/legacyArchives/jbb/workOrders/workOrderSummary';
import { workOrdersTabOf } from '$lib/legacyArchives/jbb/workOrders/workOrdersTab';
import { readWorkOrdersOf } from '$lib/server/legacyArchives/jbb/workOrders/workOrdersReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const workOrders = await readWorkOrdersOf(locals.supabase, archive, params.projectId);
	if (workOrders === null) error(notFound, noSuchProject);
	const grouping = groupingOf(url.searchParams.get('by'));
	return { project: workOrders.project, tab: workOrdersTabOf(workOrders.kept, grouping) };
};
